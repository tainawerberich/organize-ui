import { BudgetItemForm } from "@/components/budget-item-form";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getBudgetItem } from "@/services/budget";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeftIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function EditBudgetItemPage() {
  const id = Number(useParams().id);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["budget-item", id],
    queryFn: () => getBudgetItem(id),
    enabled: Number.isFinite(id),
  });

  return (
    <>
      <Button variant="ghost" size="sm" asChild className="-ml-2 w-fit">
        <Link to="/budget">
          <ArrowLeftIcon /> Voltar aos itens de orçamento
        </Link>
      </Button>
      <PageHeader title="Editar item de orçamento" description="Ajuste o valor planejado, a categoria ou o tipo do item." />
      {isLoading && <Skeleton className="h-72 w-full max-w-2xl rounded-xl" />}
      {isError && (
        <p className="text-sm text-destructive">
          Item não encontrado ou sem acesso.
        </p>
      )}
      {data && (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Dados do item</CardTitle>
            <CardDescription>O projeto de um item não pode ser alterado</CardDescription>
          </CardHeader>
          <CardContent>
            <BudgetItemForm key={data.id} item={data} />
          </CardContent>
        </Card>
      )}
    </>
  );
}
