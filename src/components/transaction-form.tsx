import { Button } from "@/components/ui/button";
import { CurrencyInput } from "@/components/ui/currency-input";
import {
  Field,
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
import { useAuth } from "@/contexts/auth-context";
import { parseZodErrors } from "@/lib/form-utils";
import { transactionSchema, type TransactionFormData } from "@/lib/schemas";
import { getBudgetItems } from "@/services/budget";
import { getProjects } from "@/services/projects";
import { formatCurrency, toDateInput } from "@/lib/format";
import { createTransaction, updateTransaction } from "@/services/transactions";
import type { Transaction } from "@/types/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ZodError } from "zod";
import { DatePickerInput } from "./date-picker";

export function TransactionForm({ transaction }: { transaction?: Transaction }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const { data: projects } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });

  const { data: budgetItems } = useQuery({
    queryKey: ["budget-items"],
    queryFn: getBudgetItems,
  });

  const [projectId, setProjectId] = useState<number | undefined>(
    transaction?.projectId,
  );
  const [budgetItemId, setBudgetItemId] = useState<number | undefined>(
    transaction?.budgetItemId ?? undefined,
  );
  const [amount, setAmount] = useState(
    transaction ? Number(transaction.amount).toFixed(2) : "", // CurrencyInput espera 2 casas
  );
  const [date, setDate] = useState(toDateInput(transaction?.date));
  const [description, setDescription] = useState(transaction?.description ?? "");
  const [type, setType] = useState<string>(transaction?.type ?? "expense");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!projectId && projects?.length) {
      setProjectId(projects[0].id);
    }
  }, [projects, projectId]);

  const mutation = useMutation({
    mutationFn: (payload: TransactionFormData) =>
      transaction
        ? updateTransaction(transaction.id, payload)
        : createTransaction(payload),
    onSuccess: () => {
      for (const key of ["transactions", "budget-report", "dashboard-summary"]) {
        queryClient.invalidateQueries({ queryKey: [key] });
      }
      navigate("/transactions");
    },
    onError: () => setErrors({ submit: "Não foi possível salvar a transação" }),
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
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="project">Projeto</FieldLabel>
          <Select
            value={projectId?.toString()}
            onValueChange={(value) => {
              setProjectId(parseInt(value));
              setBudgetItemId(undefined); // o item precisa ser do mesmo projeto
            }}
            disabled={!!transaction}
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
          <FieldLabel htmlFor="budgetItem">Item orçado (opcional)</FieldLabel>
          <Select
            value={budgetItemId?.toString() ?? "none"}
            onValueChange={(value) =>
              setBudgetItemId(value !== "none" ? parseInt(value) : undefined)
            }
          >
            <SelectTrigger id="budgetItem">
              <SelectValue placeholder="Selecione um item (opcional)" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">— Nenhum —</SelectItem>
              {budgetItems
                ?.filter((b) => b.projectId === projectId)
                .map((b) => (
                  <SelectItem key={b.id} value={b.id.toString()}>
                    {b.title} ({formatCurrency(b.amountPlanned)})
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <FieldLabel>Valor</FieldLabel>
          <CurrencyInput
            id="amount"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            currency="R$"
          />
          {errors.amount && <FieldError>{errors.amount}</FieldError>}
        </Field>

        <Field>
          <FieldLabel>Data</FieldLabel>
          <DatePickerInput id="date" value={date} onChange={setDate} />
        </Field>

        <Field>
          <FieldLabel htmlFor="description">Descrição</FieldLabel>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Compra de material..."
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="type">Tipo</FieldLabel>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger id="type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="expense">Despesa</SelectItem>
              <SelectItem value="revenue">Receita</SelectItem>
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
              : transaction
                ? "Salvar alterações"
                : "Registrar transação"}
          </Button>
          {errors.submit && <FieldError>{errors.submit}</FieldError>}
        </Field>
      </FieldGroup>
    </form>
  );
}
