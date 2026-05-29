import { FolderKanban, LayoutDashboard, LogOut, Receipt } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "@/contexts/auth-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
const summaryCards = [
  {
    title: "Projetos",
    description: "Projetos que você gerencia",
    value: "0",
    icon: FolderKanban,
  },
  {
    title: "Transações",
    description: "Movimentações registradas",
    value: "0",
    icon: Receipt,
  },
] as const;

export function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const createdAt = new Date(user.createdAt).toLocaleDateString("pt-BR");

  return (
    <div className="min-h-svh bg-muted/30">
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <LayoutDashboard className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium">Organize</p>
              <p className="text-xs text-muted-foreground">Dashboard</p>
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut />
            Sair
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <CardTitle>Olá, {user.name}</CardTitle>
                <CardDescription>
                  Bem-vindo ao seu painel de controle.
                </CardDescription>
              </div>
              <Badge variant="secondary">Conta ativa</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">E-mail:</span>{" "}
              {user.email}
            </p>
            <p>
              <span className="font-medium text-foreground">Membro desde:</span>{" "}
              {createdAt}
            </p>
          </CardContent>
        </Card>

        <Separator />

        <section className="grid gap-4 sm:grid-cols-2">
          {summaryCards.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <item.icon className="size-4 text-muted-foreground" />
                </div>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tracking-tight">
                  {item.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </section>
      </main>
    </div>
  );
}
