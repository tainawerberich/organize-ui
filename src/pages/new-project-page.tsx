import { ProjectForm } from "@/components/project-form";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewProjectPage() {
  return (
    <>
      <PageHeader
        title="Novo projeto"
        description="Defina o nome, a descrição e as datas. Os itens de orçamento são adicionados depois."
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Informações do projeto</CardTitle>
          <CardDescription>Dados básicos do projeto de pesquisa</CardDescription>
        </CardHeader>
        <CardContent>
          <ProjectForm />
        </CardContent>
      </Card>
    </>
  );
}
