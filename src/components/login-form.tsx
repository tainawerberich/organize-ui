import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type AuthMode = "login" | "register";

export interface LoginFormProps extends React.ComponentProps<"div"> {
  mode: AuthMode;
  email: string;
  password: string;
  name: string;
  infoMessage: string | null;
  errorMessage: string | null;
  isPending: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onNameChange: (value: string) => void;
  onFormSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onModeChange: (mode: AuthMode) => void;
}

export function LoginForm({
  className,
  mode,
  email,
  password,
  name,
  infoMessage,
  errorMessage,
  isPending,
  onEmailChange,
  onPasswordChange,
  onNameChange,
  onFormSubmit,
  onModeChange,
  ...props
}: LoginFormProps) {
  const isLogin = mode === "login";

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">
            {isLogin ? "Bem-vindo de volta" : "Criar conta"}
          </CardTitle>
          <CardDescription>
            {isLogin
              ? "Entre com seu e-mail e senha para acessar seus projetos"
              : "Preencha seus dados para se cadastrar no Organize"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onFormSubmit}>
            <FieldGroup>
              {!isLogin ? (
                <Field>
                  <FieldLabel htmlFor="name">Nome</FieldLabel>
                  <Input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Seu nome completo"
                    value={name}
                    onChange={(event) => onNameChange(event.target.value)}
                    required
                    disabled={isPending}
                  />
                </Field>
              ) : null}

              <Field>
                <FieldLabel htmlFor="email">E-mail</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="voce@exemplo.com"
                  value={email}
                  onChange={(event) => onEmailChange(event.target.value)}
                  required
                  disabled={isPending}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="password">Senha</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => onPasswordChange(event.target.value)}
                  required
                  disabled={isPending}
                />
                {!isLogin ? (
                  <FieldDescription>Mínimo de 6 caracteres</FieldDescription>
                ) : null}
              </Field>

              {infoMessage ? (
                <p className="rounded-md bg-primary/10 px-3 py-2 text-sm text-primary">
                  {infoMessage}
                </p>
              ) : null}

              {errorMessage ? <FieldError>{errorMessage}</FieldError> : null}

              <Field>
                <Button type="submit" disabled={isPending}>
                  {isPending ? (
                    <>
                      <Loader2 className="animate-spin" />
                      {isLogin ? "Entrando..." : "Cadastrando..."}
                    </>
                  ) : isLogin ? (
                    "Entrar"
                  ) : (
                    "Criar conta"
                  )}
                </Button>
                <FieldDescription className="text-center">
                  {isLogin ? "Não tem conta? " : "Já tem conta? "}
                  <button
                    type="button"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                    onClick={() => onModeChange(isLogin ? "register" : "login")}
                    disabled={isPending}
                  >
                    {isLogin ? "Cadastre-se" : "Entrar"}
                  </button>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
