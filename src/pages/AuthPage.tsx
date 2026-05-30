import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { LoginForm, type AuthMode } from "@/components/login-form";
import { useAuth } from "@/contexts/auth-context";
import { getApiErrorMessage } from "@/lib/api-error";
import { loginUser, registerUser } from "@/services/users.service";
import { GalleryVerticalEnd, LayoutDashboard } from "lucide-react";

export function AuthPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const loginMutation = useMutation({
    mutationFn: loginUser,
  });

  const registerMutation = useMutation({
    mutationFn: registerUser,
  });

  const activeMutation = mode === "login" ? loginMutation : registerMutation;
  const isPending = activeMutation.isPending;

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setInfoMessage(null);
    loginMutation.reset();
    registerMutation.reset();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setInfoMessage(null);
    loginMutation.reset();
    registerMutation.reset();

    const trimmedEmail = email.trim();

    if (mode === "register") {
      const createdUser = await registerMutation.mutateAsync({
        email: trimmedEmail,
        name: name.trim(),
        password,
      });

      setMode("login");
      setPassword("");
      setName("");
      setInfoMessage(
        `Conta criada com sucesso, ${createdUser.name}! Faça login para continuar.`,
      );
      return;
    }

    const authenticatedUser = await loginMutation.mutateAsync({
      email: trimmedEmail,
      password,
    });

    login(authenticatedUser);
    navigate("/dashboard", { replace: true });
  }

  const errorMessage = activeMutation.isError
    ? getApiErrorMessage(
      activeMutation.error,
      mode === "login"
        ? "Não foi possível entrar. Tente novamente."
        : "Não foi possível criar a conta. Tente novamente.",
    )
    : null;

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <LayoutDashboard className="size-5" />
          </div>
          <div>
            <p className="text-sm font-medium">Organize</p>
          </div>
        </div>

        <LoginForm
          className="w-full max-w-sm"
          mode={mode}
          email={email}
          password={password}
          name={name}
          infoMessage={infoMessage}
          errorMessage={errorMessage}
          isPending={isPending}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onNameChange={setName}
          onFormSubmit={(event) => void handleSubmit(event)}
          onModeChange={switchMode}
        />
      </div>
    </div>
  );
}
