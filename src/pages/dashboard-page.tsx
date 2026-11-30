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
import { useAuth } from "@/contexts/auth-context";
import { getBudgetReport, getDashboardSummary } from "@/services/users";
import { useQuery } from "@tanstack/react-query";
import { FolderKanban, LayoutDashboard, LogOut, Receipt } from "lucide-react";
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
    <div className="flex flex-col w-full h-full bg-muted/30">
      <header className="border-b bg-background shrink-0">
        <div className="mx-auto flex max-w-5xl w-full items-center justify-between gap-4 px-4 py-4">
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

      <main className="flex-1 mx-auto max-w-5xl w-full space-y-6 p-4 md:p-6 overflow-y-auto">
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
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">Projetos</CardTitle>
                <FolderKanban className="size-4 text-muted-foreground" />
              </div>
              <CardDescription>Projetos que você gerencia</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tracking-tight">
                {summary ? summary.projectsCount : "—"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">Transações</CardTitle>
                <Receipt className="size-4 text-muted-foreground" />
              </div>
              <CardDescription>Movimentações registradas</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tracking-tight">
                {summary ? summary.transactionsCount : "—"}
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Orçado total</CardTitle>
              <CardDescription>Soma dos itens orçados</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tracking-tight">
                {summary
                  ? new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(summary.totalPlanned)
                  : "—"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Realizado total</CardTitle>
              <CardDescription>Soma das transações</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tracking-tight">
                {summary
                  ? new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(summary.totalRealized)
                  : "—"}
              </p>
            </CardContent>
          </Card>
        </section>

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
