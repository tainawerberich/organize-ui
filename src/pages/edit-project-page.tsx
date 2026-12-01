import { ProjectForm } from "@/components/project-form";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getProject } from "@/services/projects";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeftIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function EditProjectPage() {
  const id = Number(useParams().id);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["project", id],
    queryFn: () => getProject(id),
    enabled: Number.isFinite(id),
  });

  return (
    <>
      <Button variant="ghost" size="sm" asChild className="-ml-2 w-fit">
        <Link to={Number.isFinite(id) ? `/projects/${id}` : "/projects"}>
          <ArrowLeftIcon /> Voltar ao projeto
        </Link>
      </Button>
      <PageHeader title="Editar projeto" description="Atualize o título, a descrição e as datas do projeto." />
      {isLoading && <Skeleton className="h-72 w-full max-w-2xl rounded-xl" />}
      {isError && (
        <p className="text-sm text-destructive">
          Projeto não encontrado ou sem acesso.
        </p>
      )}
      {data && (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Informações do projeto</CardTitle>
            <CardDescription>Dados básicos do projeto de pesquisa</CardDescription>
          </CardHeader>
          <CardContent>
            <ProjectForm key={data.id} project={data} />
          </CardContent>
        </Card>
      )}
    </>
  );
}
