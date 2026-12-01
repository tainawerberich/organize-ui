import { EmptyState, PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getApiErrorMessage } from "@/lib/api-error";
import { formatCurrency } from "@/lib/format";
import { deleteBudgetItem, getBudgetItems } from "@/services/budget";
import { getProjects } from "@/services/projects";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PencilIcon, PiggyBankIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router-dom";

export default function BudgetItemsPage() {
  const queryClient = useQueryClient();
  const items = useQuery({ queryKey: ["budget-items"], queryFn: getBudgetItems });
  const projects = useQuery({ queryKey: ["projects"], queryFn: getProjects });

  const projectName = (id: number) =>
    projects.data?.find((p) => p.id === id)?.title ?? `Projeto ${id}`;

  const remove = useMutation({
    mutationFn: deleteBudgetItem,
    onSuccess: () => {
      for (const key of ["budget-items", "dashboard-summary", "budget-report", "transactions"]) {
        queryClient.invalidateQueries({ queryKey: [key] });
      }
    },
  });

  function handleDelete(id: number, title: string) {
    if (
      window.confirm(
        `Excluir o item "${title}"? As transações dele continuam, mas ficam sem item.`,
      )
    ) {
      remove.mutate(id);
    }
  }

  return (
    <>
      <PageHeader
        title="Itens de orçamento"
        description="Planejamento do projeto em itens de custeio e de capital."
        actions={
          <Button asChild>
            <Link to="/budget/new">
              <PlusIcon /> Novo item
            </Link>
          </Button>
        }
      />

      {items.isError && (
        <p className="text-sm text-destructive">
          {getApiErrorMessage(items.error, "Não foi possível carregar os itens.")}
        </p>
      )}
      {remove.isError && (
        <p className="text-sm text-destructive">
          {getApiErrorMessage(remove.error, "Não foi possível excluir o item.")}
        </p>
      )}

      {items.isLoading && <Skeleton className="h-64 w-full rounded-xl" />}

      {items.data?.length === 0 && (
        <EmptyState
          icon={<PiggyBankIcon />}
          title="Nenhum item de orçamento"
          description="Cadastre os itens planejados (equipamentos, bolsas, diárias...) de um projeto."
          action={
            <Button asChild>
              <Link to="/budget/new">Adicionar item</Link>
            </Button>
          }
        />
      )}

      {items.data && items.data.length > 0 && (
        <Card>
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Item</th>
                  <th className="px-4 py-3 font-medium">Projeto</th>
                  <th className="px-4 py-3 font-medium">Tipo</th>
                  <th className="px-4 py-3 text-right font-medium">Valor orçado</th>
                  <th className="w-24 px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {items.data.map((item) => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-muted/40">
                    <td className="px-4 py-3">
                      <p className="font-medium">{item.title}</p>
                      {item.category && (
                        <p className="text-xs text-muted-foreground">{item.category}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {projectName(item.projectId)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={item.itemType === "capital" ? "default" : "secondary"} className="capitalize">
                        {item.itemType}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums">
                      {formatCurrency(item.amountPlanned)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <Button variant="ghost" size="icon" asChild aria-label={`Editar ${item.title}`} className="text-muted-foreground">
                        <Link to={`/budget/${item.id}/edit`}>
                          <PencilIcon />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Excluir ${item.title}`}
                        className="text-muted-foreground hover:text-destructive"
                        disabled={remove.isPending}
                        onClick={() => handleDelete(item.id, item.title)}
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
