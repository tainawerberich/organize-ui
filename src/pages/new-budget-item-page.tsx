import { BudgetItemForm } from "@/components/budget-item-form";

export default function NewBudgetItemPage() {
  return (
    <div className="w-full flex flex-col gap-6 p-6 md:p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Criar item orçado</h1>
        <p className="text-muted-foreground">Adicione um novo item ao seu orçamento com descrição e valor.</p>
      </div>
      <BudgetItemForm />
    </div>
  );
}
