import { ProjectForm } from "@/components/project-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewProjectPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl space-y-8 px-4 py-8 md:px-6 md:py-12">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Criar novo projeto</h1>
          <p className="text-muted-foreground">Defina o nome, descrição e datas para seu novo projeto. Você poderá adicionar itens orçados depois.</p>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Informações do Projeto</CardTitle>
            <CardDescription>Preencha os dados básicos do projeto</CardDescription>
          </CardHeader>
          <CardContent>
            <ProjectForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
