import { EmptyState, PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getApiErrorMessage } from "@/lib/api-error";
import { formatCurrency, formatDate } from "@/lib/format";
import { getBudgetItems } from "@/services/budget";
import { getProjects } from "@/services/projects";
import { deleteTransaction, getTransactions } from "@/services/transactions";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PencilIcon, PlusIcon, ReceiptIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router-dom";

export default function TransactionsPage() {
  const queryClient = useQueryClient();
  const transactions = useQuery({ queryKey: ["transactions"], queryFn: getTransactions });
  const projects = useQuery({ queryKey: ["projects"], queryFn: getProjects });
  const items = useQuery({ queryKey: ["budget-items"], queryFn: getBudgetItems });

  const projectName = (id: number) =>
    projects.data?.find((p) => p.id === id)?.title ?? `Projeto ${id}`;
  const itemName = (id?: number) =>
    id ? (items.data?.find((b) => b.id === id)?.title ?? "—") : "—";

  const remove = useMutation({
    mutationFn: deleteTransaction,
    onSuccess: () => {
      for (const key of ["transactions", "dashboard-summary", "budget-report"]) {
        queryClient.invalidateQueries({ queryKey: [key] });
      }
    },
  });

  function handleDelete(id: number, description?: string) {
    if (window.confirm(`Excluir a transação${description ? ` "${description}"` : ""}?`)) {
      remove.mutate(id);
    }
  }

  const sorted = [...(transactions.data ?? [])].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <>
      <PageHeader
        title="Transações"
        description="Despesas e receitas lançadas nos seus projetos."
        actions={
          <Button asChild>
            <Link to="/transactions/new">
              <PlusIcon /> Nova transação
            </Link>
          </Button>
        }
      />

      {transactions.isError && (
        <p className="text-sm text-destructive">
          {getApiErrorMessage(transactions.error, "Não foi possível carregar as transações.")}
        </p>
      )}
      {remove.isError && (
        <p className="text-sm text-destructive">
          {getApiErrorMessage(remove.error, "Não foi possível excluir a transação.")}
        </p>
      )}

      {transactions.isLoading && <Skeleton className="h-64 w-full rounded-xl" />}

      {transactions.data?.length === 0 && (
        <EmptyState
          icon={<ReceiptIcon />}
          title="Nenhuma transação registrada"
          description="Lance uma despesa ou receita e, se quiser, vincule-a a um item de orçamento."
          action={
            <Button asChild>
              <Link to="/transactions/new">Registrar transação</Link>
            </Button>
          }
        />
      )}

      {sorted.length > 0 && (
        <Card>
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Data</th>
                  <th className="px-4 py-3 font-medium">Descrição</th>
                  <th className="px-4 py-3 font-medium">Projeto</th>
                  <th className="px-4 py-3 font-medium">Item</th>
                  <th className="px-4 py-3 font-medium">Tipo</th>
                  <th className="px-4 py-3 text-right font-medium">Valor</th>
                  <th className="w-24 px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {sorted.map((t) => (
                  <tr key={t.id} className="border-b last:border-0 hover:bg-muted/40">
                    <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                      {formatDate(t.date)}
                    </td>
                    <td className="px-4 py-3 font-medium">{t.description || "—"}</td>
                    <td className="px-4 py-3 text-muted-foreground">{projectName(t.projectId)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{itemName(t.budgetItemId)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={t.type === "expense" ? "destructive" : "secondary"}>
                        {t.type === "expense" ? "Despesa" : "Receita"}
                      </Badge>
                    </td>
                    <td
                      className={`whitespace-nowrap px-4 py-3 text-right font-medium tabular-nums ${t.type === "expense" ? "text-destructive" : "text-emerald-500"}`}
                    >
                      {t.type === "expense" ? "− " : "+ "}
                      {formatCurrency(t.amount)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <Button variant="ghost" size="icon" asChild aria-label="Editar transação" className="text-muted-foreground">
                        <Link to={`/transactions/${t.id}/edit`}>
                          <PencilIcon />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Excluir transação"
                        className="text-muted-foreground hover:text-destructive"
                        disabled={remove.isPending}
                        onClick={() => handleDelete(t.id, t.description)}
                      >
                        <Trash2Icon />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </>
  );
}
