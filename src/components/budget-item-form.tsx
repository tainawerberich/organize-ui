import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { parseZodErrors } from "@/lib/form-utils";
import { budgetItemSchema, type BudgetItemFormData } from "@/lib/schemas";
import { createBudgetItem } from "@/services/budget";
import { getProjects } from "@/services/projects";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ZodError } from "zod";

export function BudgetItemForm() {
  const navigate = useNavigate();
  const [projectId, setProjectId] = useState<number | undefined>(undefined);
  const [title, setTitle] = useState("");
  const [amountPlanned, setAmountPlanned] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [itemType, setItemType] = useState("custeio");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: projects } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });

  useEffect(() => {
    if (!projectId && projects?.length) {
      setProjectId(projects[0].id);
    }
  }, [projects, projectId]);

  const mutation = useMutation({
    mutationFn: (payload: BudgetItemFormData) => createBudgetItem(payload),
    onSuccess: () => navigate("/dashboard"),
    onError: () => setErrors({ submit: "Erro ao salvar o item" }),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      const payload = budgetItemSchema.parse({
        projectId,
        title: title.trim(),
        amountPlanned: parseFloat(amountPlanned || "0"),
        category: category || undefined,
        notes: notes || undefined,
        itemType,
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
    <form onSubmit={handleSubmit} className="max-w-md space-y-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="project">Projeto</FieldLabel>
          <select
            id="project"
            className="w-full rounded-md border p-2"
            value={projectId}
            onChange={(e) => setProjectId(parseInt(e.target.value))}
          >
            {projects?.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
          {errors.projectId && <FieldError>{errors.projectId}</FieldError>}
        </Field>

        <Field>
          <FieldLabel htmlFor="title">Título</FieldLabel>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && <FieldError>{errors.title}</FieldError>}
        </Field>

        <Field>
          <FieldLabel htmlFor="amount">Valor orçado</FieldLabel>
          <Input
            id="amount"
            type="number"
            step="0.01"
            value={amountPlanned}
            onChange={(e) => setAmountPlanned(e.target.value)}
          />
          {errors.amountPlanned && (
            <FieldError>{errors.amountPlanned}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="category">Categoria</FieldLabel>
          <Input
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="notes">Observações</FieldLabel>
          <Input
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <FieldDescription>Opcional</FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="type">Tipo</FieldLabel>
          <select
            id="type"
            className="w-full rounded-md border p-2"
            value={itemType}
            onChange={(e) => setItemType(e.target.value)}
          >
            <option value="custeio">Custeio</option>
            <option value="capital">Capital</option>
          </select>
        </Field>

        <Field>
          <Button type="submit" disabled={mutation.isPending || hasErrors}>
            {mutation.isPending ? "Salvando..." : "Salvar item orçado"}
          </Button>
          {errors.submit && <FieldError>{errors.submit}</FieldError>}
        </Field>
      </FieldGroup>
    </form>
  );
}
