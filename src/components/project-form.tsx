import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/auth-context";
import { parseZodErrors } from "@/lib/form-utils";
import { projectSchema, type ProjectFormData } from "@/lib/schemas";
import { toDateInput } from "@/lib/format";
import { createProject, updateProject } from "@/services/projects";
import type { Project } from "@/types/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ZodError } from "zod";
import { DatePickerInput } from "./date-picker";

export function ProjectForm({ project }: { project?: Project }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState(project?.title ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [startDate, setStartDate] = useState(toDateInput(project?.startDate));
  const [endDate, setEndDate] = useState(toDateInput(project?.endDate));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const mutation = useMutation({
    mutationFn: (payload: ProjectFormData) =>
      project ? updateProject(project.id, payload) : createProject(payload),
    onSuccess: () => {
      for (const key of ["projects", "project", "dashboard-summary"]) {
        queryClient.invalidateQueries({ queryKey: [key] });
      }
      navigate(project ? `/projects/${project.id}` : "/projects");
    },
    onError: () => setErrors({ submit: "Não foi possível salvar o projeto" }),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      const payload = projectSchema.parse({
        title: title.trim(),
        description: description.trim() || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        ownerId: user?.id,
      });

      await mutation.mutateAsync(payload);
    } catch (error) {
      if (error instanceof ZodError) {
        setErrors(parseZodErrors(error));
      }
    }
  };

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="title">Título</FieldLabel>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Nome do projeto"
          />
          {errors.title && <FieldError>{errors.title}</FieldError>}
        </Field>

        <Field>
          <FieldLabel htmlFor="description">Descrição</FieldLabel>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Detalhes do projeto"
          />
          <FieldDescription>Opcional</FieldDescription>
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="startDate">Início</FieldLabel>
            <DatePickerInput id="startDate" value={startDate} onChange={setStartDate} />
          </Field>

          <Field>
            <FieldLabel htmlFor="endDate">Término</FieldLabel>
            <DatePickerInput id="endDate" value={endDate} onChange={setEndDate} />
          </Field>
        </div>

        <Field>
          <Button
            type="submit"
            disabled={mutation.isPending || hasErrors}
            className="w-full"
          >
            {mutation.isPending
              ? "Salvando..."
              : project
                ? "Salvar alterações"
                : "Criar projeto"}
          </Button>
          {errors.submit ? <FieldError>{errors.submit}</FieldError> : null}
        </Field>
      </FieldGroup>
    </form>
  );
}
