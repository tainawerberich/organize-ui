import { EmptyState, PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/auth-context";
import { getApiErrorMessage } from "@/lib/api-error";
import { formatDate } from "@/lib/format";
import { deleteProject, getProjects } from "@/services/projects";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CalendarIcon,
  FolderKanbanIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectsPage() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { data: projects, isLoading, isError, error } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });

  const remove = useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      for (const key of ["projects", "dashboard-summary", "budget-report", "budget-items", "transactions"]) {
        queryClient.invalidateQueries({ queryKey: [key] });
      }
    },
  });

  function handleDelete(id: number, title: string) {
    if (
      window.confirm(
        `Excluir o projeto "${title}"? Itens de orçamento, transações e documentos dele também serão excluídos.`,
      )
    ) {
      remove.mutate(id);
    }
  }

  return (
    <>
      <PageHeader
        title="Projetos"
        description="Projetos de pesquisa que você coordena ou dos quais participa."
        actions={
          <Button asChild>
            <Link to="/projects/new">
              <PlusIcon /> Novo projeto
            </Link>
          </Button>
        }
      />

      {isError && (
        <p className="text-sm text-destructive">
          {getApiErrorMessage(error, "Não foi possível carregar os projetos.")}
        </p>
      )}
      {remove.isError && (
        <p className="text-sm text-destructive">
          {getApiErrorMessage(remove.error, "Não foi possível excluir o projeto.")}
        </p>
      )}

      {isLoading && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-40 w-full rounded-xl" />
          ))}
        </div>
      )}

      {projects?.length === 0 && (
        <EmptyState
          icon={<FolderKanbanIcon />}
          title="Nenhum projeto cadastrado"
          description="Crie o primeiro projeto de pesquisa para começar a planejar o orçamento."
          action={
            <Button asChild>
              <Link to="/projects/new">Criar projeto</Link>
            </Button>
          }
        />
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects?.map((p) => (
          <Card key={p.id} className="flex flex-col transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 space-y-1">
                  <CardTitle className="truncate text-base">
                    <Link to={`/projects/${p.id}`} className="hover:underline">
                      {p.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="flex items-center gap-1.5">
                    <CalendarIcon className="size-3.5" />
                    {p.startDate || p.endDate
                      ? `${formatDate(p.startDate)} a ${formatDate(p.endDate)}`
                      : "Sem datas definidas"}
                  </CardDescription>
                </div>
                {p.ownerId === user?.id ? (
                  <Badge variant="secondary">Dono</Badge>
                ) : (
                  <Badge variant="outline">Membro</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-4">
              <p className="line-clamp-3 text-sm text-muted-foreground">
                {p.description || "Sem descrição."}
              </p>
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="sm" asChild>
                  <Link to={`/projects/${p.id}`}>
                    <UsersIcon /> Membros e documentos
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" asChild aria-label={`Editar ${p.title}`}>
                  <Link to={`/projects/${p.id}/edit`}>
                    <PencilIcon />
                  </Link>
                </Button>
              {p.ownerId === user?.id && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    disabled={remove.isPending}
                    onClick={() => handleDelete(p.id, p.title)}
                  >
                    <Trash2Icon /> Excluir
                  </Button>
                </>
              )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
