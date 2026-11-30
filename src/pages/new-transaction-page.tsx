import { TransactionForm } from "@/components/transaction-form";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewTransactionPage() {
  return (
    <>
      <PageHeader
        title="Nova transação"
        description="Registre uma despesa ou receita e, se quiser, vincule a um item de orçamento."
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Dados da transação</CardTitle>
          <CardDescription>Valor, data e item relacionado</CardDescription>
        </CardHeader>
        <CardContent>
          <TransactionForm />
        </CardContent>
      </Card>
    </>
  );
}
