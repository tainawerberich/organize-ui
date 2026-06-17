import { TransactionForm } from "@/components/transaction-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewTransactionPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl space-y-8 px-4 py-8 md:px-6 md:py-12">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Registrar transação</h1>
          <p className="text-muted-foreground">Registre uma despesa ou receita para acompanhar as movimentações financeiras do seu projeto.</p>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Nova Transação</CardTitle>
            <CardDescription>Registre um movimento financeiro</CardDescription>
          </CardHeader>
          <CardContent>
            <TransactionForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
