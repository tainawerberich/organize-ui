import { BudgetItemForm } from "@/components/budget-item-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewBudgetItemPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl space-y-8 px-4 py-8 md:px-6 md:py-12">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Criar item orçado</h1>
          <p className="text-muted-foreground">Adicione um novo item ao seu orçamento, especificando o valor planejado e a categoria.</p>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Novo Item Orçado</CardTitle>
            <CardDescription>Defina os detalhes do item para o projeto</CardDescription>
          </CardHeader>
          <CardContent>
            <BudgetItemForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
