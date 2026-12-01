import { TransactionForm } from "@/components/transaction-form";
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
import { getTransaction } from "@/services/transactions";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeftIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function EditTransactionPage() {
  const id = Number(useParams().id);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["transaction", id],
    queryFn: () => getTransaction(id),
    enabled: Number.isFinite(id),
  });

  return (
    <>
      <Button variant="ghost" size="sm" asChild className="-ml-2 w-fit">
        <Link to="/transactions">
          <ArrowLeftIcon /> Voltar às transações
        </Link>
      </Button>
      <PageHeader title="Editar transação" description="Corrija o valor, a data, a descrição ou o item vinculado." />
      {isLoading && <Skeleton className="h-72 w-full max-w-2xl rounded-xl" />}
      {isError && (
        <p className="text-sm text-destructive">
          Transação não encontrada ou sem acesso.
        </p>
      )}
      {data && (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Dados da transação</CardTitle>
            <CardDescription>O projeto de uma transação não pode ser alterado</CardDescription>
          </CardHeader>
          <CardContent>
            <TransactionForm key={data.id} transaction={data} />
          </CardContent>
        </Card>
      )}
    </>
  );
}
