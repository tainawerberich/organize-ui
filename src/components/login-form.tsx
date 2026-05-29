import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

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
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={onFormSubmit}>
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">
                  {isLogin ? "Bem-vindo de volta" : "Criar conta"}
                </h1>
                <p className="text-balance text-muted-foreground">
                  {isLogin
                    ? "Entre na sua conta Organize"
                    : "Cadastre-se para começar a organizar"}
                </p>
              </div>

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
                  autoComplete={
                    isLogin ? "current-password" : "new-password"
                  }
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => onPasswordChange(event.target.value)}
                  required
                  disabled={isPending}
                />
              </Field>

              {infoMessage ? (
                <p className="text-sm text-muted-foreground">{infoMessage}</p>
              ) : null}

              {errorMessage ? <FieldError>{errorMessage}</FieldError> : null}

              <Field>
                <Button type="submit" className="w-full" disabled={isPending}>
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
              </Field>

              <FieldDescription className="text-center">
                {isLogin ? (
                  <>
                    Não tem conta?{" "}
                    <button
                      type="button"
                      className="underline underline-offset-2 hover:text-primary"
                      onClick={() => onModeChange("register")}
                      disabled={isPending}
                    >
                      Cadastre-se
                    </button>
                  </>
                ) : (
                  <>
                    Já tem conta?{" "}
                    <button
                      type="button"
                      className="underline underline-offset-2 hover:text-primary"
                      onClick={() => onModeChange("login")}
                      disabled={isPending}
                    >
                      Entrar
                    </button>
                  </>
                )}
              </FieldDescription>
            </FieldGroup>
          </form>

          <div className="relative hidden bg-gradient-to-br from-primary/20 via-primary/10 to-muted md:block">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <p className="text-3xl font-semibold tracking-tight">Organize</p>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                Gerencie projetos e finanças em um só lugar.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <FieldDescription className="px-6 text-center">
        Ao continuar, você concorda com os termos de uso do Organize.
      </FieldDescription>
    </div>
  );
}
