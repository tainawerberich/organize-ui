import { EmptyState, PageHeader, UsageBar } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/auth-context";
import { formatCurrency } from "@/lib/format";
import { getBudgetReport, getDashboardSummary } from "@/services/users";
import { useQuery } from "@tanstack/react-query";
import {
  FolderKanbanIcon,
  PiggyBankIcon,
  PlusIcon,
  ReceiptIcon,
  TrendingDownIcon,
  WalletIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

function Kpi({
  title,
  icon,
  value,
  hint,
  loading,
  tone = "default",
}: {
  title: string;
  icon: ReactNode;
  value: string;
  hint?: ReactNode;
  loading: boolean;
  tone?: "default" | "danger" | "success";
}) {
  const toneClass =
    tone === "danger"
      ? "text-destructive"
      : tone === "success"
        ? "text-emerald-500"
        : "";
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary [&>svg]:size-4">
          {icon}
        </div>
      </CardHeader>
      <CardContent className="space-y-1">
        {loading ? (
          <Skeleton className="h-8 w-28" />
        ) : (
          <p className={`text-2xl font-semibold tracking-tight ${toneClass}`}>
            {value}
          </p>
        )}
        {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
      </CardContent>
    </Card>
  );
}

export function DashboardPage() {
  const { user } = useAuth();

  const summary = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: getDashboardSummary,
  });
  const report = useQuery({
    queryKey: ["budget-report"],
    queryFn: getBudgetReport,
  });

  const planned = summary.data?.totalPlanned ?? 0;
  const realized = summary.data?.totalRealized ?? 0;
  const usage = planned > 0 ? (realized / planned) * 100 : 0;
  const balance = planned - realized;
  // Agrupa o relatório por categoria (itens sem categoria vão para "Sem categoria")
  const byCategory = Object.values(
    (report.data ?? []).reduce<
      Record<string, { name: string; planned: number; realized: number }>
    >((acc, row) => {
      const name = row.category?.trim() || "Sem categoria";
      acc[name] ??= { name, planned: 0, realized: 0 };
      acc[name].planned += row.planned;
      acc[name].realized += row.realized;
      return acc;
    }, {}),
  ).sort((a, b) => b.planned - a.planned);
  const firstName = user?.name?.split(" ")[0] ?? "";

  return (
    <>
      <PageHeader
        title={`Olá, ${firstName}`}
        description="Acompanhe o orçamento dos seus projetos de pesquisa."
        actions={
          <>
            <Button variant="outline" asChild>
              <Link to="/projects/new">
                <PlusIcon /> Novo projeto
              </Link>
            </Button>
            <Button asChild>
              <Link to="/transactions/new">
                <PlusIcon /> Nova transação
              </Link>
            </Button>
          </>
        }
      />

      {summary.isError && (
        <p className="text-sm text-destructive">
          Não foi possível carregar o resumo. Verifique a conexão com a API.
        </p>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          title="Projetos"
          icon={<FolderKanbanIcon />}
          value={String(summary.data?.projectsCount ?? 0)}
          hint="que você possui ou participa"
          loading={summary.isLoading}
        />
        <Kpi
          title="Transações"
          icon={<ReceiptIcon />}
          value={String(summary.data?.transactionsCount ?? 0)}
          hint="movimentações registradas"
          loading={summary.isLoading}
        />
        <Kpi
          title="Orçado"
          icon={<PiggyBankIcon />}
          value={formatCurrency(planned)}
          hint="soma dos itens de orçamento"
          loading={summary.isLoading}
        />
        <Kpi
          title="Realizado"
          icon={<TrendingDownIcon />}
          value={formatCurrency(realized)}
          hint={planned > 0 ? `${usage.toFixed(0)}% do orçado` : "sem orçamento"}
          loading={summary.isLoading}
        />
      </section>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <CardTitle>Execução do orçamento</CardTitle>
              <CardDescription>
                Despesas lançadas em cada item, comparadas ao valor orçado
              </CardDescription>
            </div>
            {planned > 0 && (
              <div className="text-right text-sm">
                <p className="text-muted-foreground">Saldo disponível</p>
                <p
                  className={`font-semibold ${balance < 0 ? "text-destructive" : "text-emerald-500"}`}
                >
                  {formatCurrency(balance)}
                </p>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {report.isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : report.data && report.data.length > 0 ? (
            <ul className="divide-y">
              {report.data.map((row) => {
                const pct = row.planned > 0 ? (row.realized / row.planned) * 100 : 0;
                return (
                  <li
                    key={row.budgetItemId}
                    className="grid gap-2 py-4 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_9.5rem] md:items-center md:gap-6"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium">{row.title}</p>
                      <p className="text-xs capitalize text-muted-foreground">
                        {row.itemType}
                        {row.category ? ` · ${row.category}` : ""}
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <UsageBar value={pct} />
                      <p className="text-xs text-muted-foreground">
                        {formatCurrency(row.realized)} de{" "}
                        {formatCurrency(row.planned)} ({pct.toFixed(0)}%)
                      </p>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 md:block md:text-right">
                      <p className="text-xs text-muted-foreground">
                        {row.balance < 0 ? "Estourou" : "Saldo"}
                      </p>
                      <p
                        className={`text-sm font-semibold tabular-nums ${row.balance < 0 ? "text-destructive" : ""}`}
                      >
                        {formatCurrency(Math.abs(row.balance))}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState
              icon={<WalletIcon />}
              title="Nenhum item de orçamento ainda"
              description="Cadastre os itens de custeio e capital do projeto para acompanhar o quanto já foi gasto."
              action={
                <Button asChild>
                  <Link to="/budget/new">Adicionar item</Link>
                </Button>
              }
            />
          )}
        </CardContent>
      </Card>
      {byCategory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Orçado × realizado por categoria</CardTitle>
            <CardDescription>
              Soma dos itens de cada categoria
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {byCategory.map((c) => {
                const pct = c.planned > 0 ? (c.realized / c.planned) * 100 : 0;
                return (
                  <li key={c.name} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-medium">{c.name}</span>
                      <span className="tabular-nums text-muted-foreground">
                        {formatCurrency(c.realized)} de {formatCurrency(c.planned)} ({pct.toFixed(0)}%)
                      </span>
                    </div>
                    <UsageBar value={pct} />
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      )}
    </>
  );
}
