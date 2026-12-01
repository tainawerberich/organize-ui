import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { parseZodErrors } from "@/lib/form-utils";
import { budgetItemSchema, type BudgetItemFormData } from "@/lib/schemas";
import { createBudgetItem, updateBudgetItem } from "@/services/budget";
import { getProjects } from "@/services/projects";
import type { BudgetItem } from "@/types/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ZodError } from "zod";

export function BudgetItemForm({ item }: { item?: BudgetItem }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [projectId, setProjectId] = useState<number | undefined>(
    item?.projectId,
  );
  const [title, setTitle] = useState(item?.title ?? "");
  const [amountPlanned, setAmountPlanned] = useState(
    item ? String(item.amountPlanned) : "",
  );
  const [category, setCategory] = useState(item?.category ?? "");
  const [notes, setNotes] = useState(item?.notes ?? "");
  const [itemType, setItemType] = useState<string>(item?.itemType ?? "custeio");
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
    mutationFn: (payload: BudgetItemFormData) =>
      item ? updateBudgetItem(item.id, payload) : createBudgetItem(payload),
    onSuccess: () => {
      for (const key of ["budget-items", "budget-report", "dashboard-summary"]) {
        queryClient.invalidateQueries({ queryKey: [key] });
      }
      navigate("/budget");
    },
    onError: () => setErrors({ submit: "Não foi possível salvar o item" }),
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
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="project">Projeto</FieldLabel>
          <Select
            value={projectId?.toString()}
            onValueChange={(value) => setProjectId(parseInt(value))}
            disabled={!!item}
          >
            <SelectTrigger id="project">
              <SelectValue placeholder="Selecione um projeto" />
            </SelectTrigger>
            <SelectContent>
              {projects?.map((p) => (
                <SelectItem key={p.id} value={p.id.toString()}>
                  {p.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.projectId && <FieldError>{errors.projectId}</FieldError>}
        </Field>

        <Field>
          <FieldLabel htmlFor="title">Título</FieldLabel>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Equipamento de TI"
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
            placeholder="0.00"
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
            placeholder="Ex: TI, Infraestrutura..."
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="notes">Observações</FieldLabel>
          <Input
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Detalhes opcionais"
          />
          <FieldDescription>Opcional</FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="type">Tipo</FieldLabel>
          <Select value={itemType} onValueChange={setItemType}>
            <SelectTrigger id="type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="custeio">Custeio</SelectItem>
              <SelectItem value="capital">Capital</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <Button
            type="submit"
            disabled={mutation.isPending || hasErrors}
            className="w-full"
          >
            {mutation.isPending
              ? "Salvando..."
              : item
                ? "Salvar alterações"
                : "Salvar item orçado"}
          </Button>
          {errors.submit && <FieldError>{errors.submit}</FieldError>}
        </Field>
      </FieldGroup>
    </form>
  );
}
