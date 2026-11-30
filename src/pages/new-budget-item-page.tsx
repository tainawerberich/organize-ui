import { BudgetItemForm } from "@/components/budget-item-form";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewBudgetItemPage() {
  return (
    <>
      <PageHeader
        title="Novo item de orçamento"
        description="Planeje um item de custeio (consumo, serviços, bolsas) ou de capital (equipamentos)."
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Dados do item</CardTitle>
          <CardDescription>Valor planejado e classificação</CardDescription>
        </CardHeader>
        <CardContent>
          <BudgetItemForm />
        </CardContent>
      </Card>
    </>
  );
}
