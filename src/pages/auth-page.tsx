import { useMutation } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ZodError } from "zod";

import { LoginForm, type AuthMode } from "@/components/login-form";
import { useAuth } from "@/contexts/auth-context";
import { getApiErrorMessage } from "@/lib/api-error";
import { parseZodErrors } from "@/lib/form-utils";
import { loginSchema, registerSchema } from "@/lib/schemas";
import { loginUser, registerUser } from "@/services/users";

export function AuthPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});

  const loginMutation = useMutation({ mutationFn: loginUser });
  const registerMutation = useMutation({ mutationFn: registerUser });

  const activeMutation = mode === "login" ? loginMutation : registerMutation;
  const isPending = activeMutation.isPending;

  const resetForm = () => {
    setInfoMessage(null);
    setValidationErrors({});
    loginMutation.reset();
    registerMutation.reset();
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    resetForm();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resetForm();

    const trimmedEmail = email.trim();

    try {
      if (mode === "register") {
        const validatedData = registerSchema.parse({
          email: trimmedEmail,
          name: name.trim(),
          password,
        });

        const createdUser = await registerMutation.mutateAsync(validatedData);

        setMode("login");
        setPassword("");
        setName("");
        setInfoMessage(
          `Conta criada com sucesso, ${createdUser.name}! Faça login para continuar.`,
        );
        return;
      }

      const validatedData = loginSchema.parse({
        email: trimmedEmail,
        password,
      });

      const authenticatedUser = await loginMutation.mutateAsync(validatedData);
      login(authenticatedUser);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      if (error instanceof ZodError) {
        setValidationErrors(parseZodErrors(error));
      }
    }
  };

  const errorMessage = useMemo(() => {
    if (!activeMutation.isError) return null;

    const defaultMessage =
      mode === "login"
        ? "Não foi possível entrar. Tente novamente."
        : "Não foi possível criar a conta. Tente novamente.";

    return getApiErrorMessage(activeMutation.error, defaultMessage);
  }, [activeMutation.isError, activeMutation.error, mode]);

  const displayError = useMemo(
    () =>
      errorMessage ||
      validationErrors.email ||
      validationErrors.password ||
      validationErrors.name ||
      null,
    [errorMessage, validationErrors],
  );

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <div className="flex flex-col items-center gap-4">
          <img src="/logo.png" alt="Organize" className="h-16 w-auto" />
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground">Organize</h1>
            <p className="text-sm text-muted-foreground">Gerencie seus projetos e orçamentos</p>
          </div>
        </div>

        <LoginForm
          className="w-full max-w-sm"
          mode={mode}
          email={email}
          password={password}
          name={name}
          infoMessage={infoMessage}
          errorMessage={displayError}
          isPending={isPending}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onNameChange={setName}
          onFormSubmit={handleSubmit}
          onModeChange={switchMode}
        />
      </div>
    </div>
  );
}
