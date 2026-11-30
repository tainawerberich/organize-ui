import { ProjectForm } from "@/components/project-form";

export default function NewProjectPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Criar novo projeto</h1>
      <ProjectForm />
    </div>
  );
}
