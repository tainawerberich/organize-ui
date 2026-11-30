import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/auth-context";
import { parseZodErrors } from "@/lib/form-utils";
import { transactionSchema, type TransactionFormData } from "@/lib/schemas";
import { getBudgetItems } from "@/services/budget";
import { getProjects } from "@/services/projects";
import { createTransaction } from "@/services/transactions";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ZodError } from "zod";

export function TransactionForm() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const { data: projects } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });

  const { data: budgetItems } = useQuery({
    queryKey: ["budgetItems"],
    queryFn: getBudgetItems,
  });

  const [projectId, setProjectId] = useState<number | undefined>(undefined);
  const [budgetItemId, setBudgetItemId] = useState<number | undefined>(
    undefined,
  );
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("expense");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!projectId && projects?.length) {
      setProjectId(projects[0].id);
    }
  }, [projects, projectId]);

  const mutation = useMutation({
    mutationFn: (payload: TransactionFormData) => createTransaction(payload),
    onSuccess: () => navigate("/dashboard"),
    onError: () => setErrors({ submit: "Erro ao registrar a transação" }),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      const payload = transactionSchema.parse({
        projectId,
        budgetItemId: budgetItemId || null,
        amount: parseFloat(amount || "0"),
        date: date || undefined,
        description: description || undefined,
        type,
        recordedById: user?.id,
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
          <FieldLabel htmlFor="budgetItem">Item orçado (opcional)</FieldLabel>
          <select
            id="budgetItem"
            className="w-full rounded-md border p-2"
            value={budgetItemId ?? ""}
            onChange={(e) =>
              setBudgetItemId(
                e.target.value ? parseInt(e.target.value) : undefined,
              )
            }
          >
            <option value="">— Nenhum —</option>
            {budgetItems?.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title} (R$ {b.amountPlanned})
              </option>
            ))}
          </select>
        </Field>

        <Field>
          <FieldLabel htmlFor="amount">Valor</FieldLabel>
          <Input
            id="amount"
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {errors.amount && <FieldError>{errors.amount}</FieldError>}
        </Field>

        <Field>
          <FieldLabel htmlFor="date">Data</FieldLabel>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="description">Descrição</FieldLabel>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="type">Tipo</FieldLabel>
          <select
            id="type"
            className="w-full rounded-md border p-2"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="expense">Despesa</option>
            <option value="revenue">Receita</option>
          </select>
        </Field>

        <Field>
          <Button type="submit" disabled={mutation.isPending || hasErrors}>
            {mutation.isPending ? "Registrando..." : "Registrar transação"}
          </Button>
          {errors.submit && <FieldError>{errors.submit}</FieldError>}
        </Field>
      </FieldGroup>
    </form>
  );
}
