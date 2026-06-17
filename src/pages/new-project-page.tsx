import { ProjectForm } from "@/components/project-form";

export default function NewProjectPage() {
  return (
    <div className="w-full flex flex-col gap-6 p-6 md:p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Criar novo projeto</h1>
        <p className="text-muted-foreground">Defina o nome, descrição e orçamento para o seu projeto.</p>
      </div>
      <ProjectForm />
    </div>
  );
}
