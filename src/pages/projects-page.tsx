import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getApiErrorMessage } from "@/lib/api-error";
import { deleteProject, getProjects } from "@/services/projects";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectsPage() {
  const queryClient = useQueryClient();
  const { data: projects, isLoading, isError, error } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });

  const remove = useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-summary"] });
      queryClient.invalidateQueries({ queryKey: ["budget-report"] });
    },
  });

  function handleDelete(id: number, title: string) {
    if (window.confirm(`Excluir o projeto "${title}"?`)) remove.mutate(id);
  }

  const fmt = (d?: string) => (d ? new Date(d).toLocaleDateString("pt-BR") : "—");

  return (
    <div className="p-6 space-y-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Meus projetos</h1>
        <Button asChild>
          <Link to="/projects/new">Novo projeto</Link>
        </Button>
      </div>

      {isLoading && <p className="text-muted-foreground">Carregando…</p>}
      {isError && (
        <p className="text-destructive">
          {getApiErrorMessage(error, "Não foi possível carregar os projetos.")}
        </p>
      )}
      {remove.isError && (
        <p className="text-destructive">
          {getApiErrorMessage(remove.error, "Não foi possível excluir o projeto.")}
        </p>
      )}
      {projects?.length === 0 && (
        <p className="text-muted-foreground">Nenhum projeto cadastrado.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {projects?.map((p) => (
          <Card key={p.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base">{p.title}</CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Excluir ${p.title}`}
                  disabled={remove.isPending}
                  onClick={() => handleDelete(p.id, p.title)}
                >
                  <Trash2 />
                </Button>
              </div>
              <CardDescription>
                {fmt(p.startDate)} a {fmt(p.endDate)}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {p.description || "Sem descrição."}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
