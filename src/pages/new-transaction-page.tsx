import { TransactionForm } from "@/components/transaction-form";

export default function NewTransactionPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Registrar transação</h1>
      <TransactionForm />
    </div>
  );
}
