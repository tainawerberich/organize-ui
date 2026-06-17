import { TransactionForm } from "@/components/transaction-form";

export default function NewTransactionPage() {
  return (
    <div className="w-full flex flex-col gap-6 p-6 md:p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Registrar transação</h1>
        <p className="text-muted-foreground">Registre uma nova movimentação financeira no seu projeto.</p>
      </div>
      <TransactionForm />
    </div>
  );
}
