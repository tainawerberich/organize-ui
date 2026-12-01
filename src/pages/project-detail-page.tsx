import { PageHeader } from "@/components/page-header";
import { ProjectDocuments } from "@/components/project-documents";
import { ProjectMembers } from "@/components/project-members";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/auth-context";
import { formatDate } from "@/lib/format";
import { getProject } from "@/services/projects";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeftIcon, CalendarIcon, PencilIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function ProjectDetailPage() {
  const id = Number(useParams().id);
  const { user } = useAuth();
  const { data: project, isLoading, isError } = useQuery({
    queryKey: ["project", id],
    queryFn: () => getProject(id),
    enabled: Number.isFinite(id),
  });

  const isOwner = !!project && project.ownerId === user?.id;

  return (
    <>
      <Button variant="ghost" size="sm" asChild className="-ml-2 w-fit">
        <Link to="/projects">
          <ArrowLeftIcon /> Projetos
        </Link>
      </Button>

      {isLoading && <Skeleton className="h-24 w-full rounded-xl" />}
      {isError && (
        <p className="text-sm text-destructive">
          Projeto não encontrado ou você não tem acesso a ele.
        </p>
      )}

      {project && (
        <>
          <PageHeader
            title={project.title}
            description={project.description || "Sem descrição."}
            actions={
              <>
                <Badge variant={isOwner ? "secondary" : "outline"}>
                  {isOwner ? "Dono" : "Membro"}
                </Badge>
                <Button variant="outline" asChild>
                  <Link to={`/projects/${project.id}/edit`}>
                    <PencilIcon /> Editar
                  </Link>
                </Button>
              </>
            }
          />
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarIcon className="size-4" />
            {project.startDate || project.endDate
              ? `${formatDate(project.startDate)} a ${formatDate(project.endDate)}`
              : "Sem datas definidas"}
          </p>

          <div className="grid gap-6 lg:grid-cols-2">
            <ProjectMembers projectId={project.id} isOwner={isOwner} />
            <ProjectDocuments projectId={project.id} />
          </div>
        </>
      )}
    </>
  );
}
