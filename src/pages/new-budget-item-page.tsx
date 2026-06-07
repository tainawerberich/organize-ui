import { BudgetItemForm } from "@/components/budget-item-form";

export default function NewBudgetItemPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Criar item orçado</h1>
      <BudgetItemForm />
    </div>
  );
}
