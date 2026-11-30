import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { getBudgetReport, getDashboardSummary } from "@/services/users";
import { useQuery } from "@tanstack/react-query";
import { FolderKanban, LogOut, Receipt } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const { data: summary } = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: getDashboardSummary,
  });

  const { data: report } = useQuery({
    queryKey: ["budget-report"],
    queryFn: getBudgetReport,
  });

  if (!user) return null;

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const createdAt = new Date(user.createdAt).toLocaleDateString("pt-BR");

  return (
    <div className="flex flex-col w-full h-full bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm shrink-0">
        <div className="mx-auto flex max-w-7xl w-full items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Organize" className="h-10 w-auto" />
            <div>
              <p className="text-sm font-semibold">Organize</p>
              <p className="text-xs text-muted-foreground">
                Dashboard Financeiro
              </p>
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="size-4" />
            Sair
          </Button>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-7xl w-full space-y-8 p-6 overflow-y-auto">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight">
            Bem-vindo, {user.name}
          </h1>
          <p className="text-muted-foreground">
            Acompanhe seus projetos, orçamentos e transações em tempo real.
          </p>
        </div>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Projetos</CardTitle>
                <FolderKanban className="size-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="text-2xl font-bold text-primary">
                {summary ? summary.projectsCount : "—"}
              </p>
              <p className="text-xs text-muted-foreground">projetos ativos</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  Transações
                </CardTitle>
                <Receipt className="size-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="text-2xl font-bold text-accent">
                {summary ? summary.transactionsCount : "—"}
              </p>
              <p className="text-xs text-muted-foreground">movimentações</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Orçado</CardTitle>
                <div className="size-2 rounded-full bg-primary" />
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="text-2xl font-bold text-primary">
                {summary
                  ? new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                      maximumFractionDigits: 0,
                    }).format(summary.totalPlanned)
                  : "—"}
              </p>
              <p className="text-xs text-muted-foreground">total planejado</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Realizado</CardTitle>
                <div className="size-2 rounded-full bg-destructive" />
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="text-2xl font-bold text-destructive">
                {summary
                  ? new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                      maximumFractionDigits: 0,
                    }).format(summary.totalRealized)
                  : "—"}
              </p>
              <p className="text-xs text-muted-foreground">total gasto</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Informações da Conta</CardTitle>
            <CardDescription>Detalhes sobre sua conta e adesão</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">E-mail</p>
              <p className="font-medium">{user.email}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Membro desde</p>
              <p className="font-medium">{createdAt}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Orçado × realizado por item</CardTitle>
            <CardDescription>Despesas vinculadas a cada item de orçamento</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            {report && report.length > 0 ? (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="py-2 pr-4">Item</th>
                    <th className="py-2 pr-4">Tipo</th>
                    <th className="py-2 pr-4 text-right">Orçado</th>
                    <th className="py-2 pr-4 text-right">Realizado</th>
                    <th className="py-2 text-right">Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {report.map((r) => (
                    <tr key={r.budgetItemId} className="border-b last:border-0">
                      <td className="py-2 pr-4">{r.title}</td>
                      <td className="py-2 pr-4 capitalize">{r.itemType}</td>
                      <td className="py-2 pr-4 text-right">{BRL.format(r.planned)}</td>
                      <td className="py-2 pr-4 text-right">{BRL.format(r.realized)}</td>
                      <td className={"py-2 text-right " + (r.balance < 0 ? "text-destructive font-medium" : "")}>
                        {BRL.format(r.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-sm text-muted-foreground">Nenhum item de orçamento cadastrado.</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
