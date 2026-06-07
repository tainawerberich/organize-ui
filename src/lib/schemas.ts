import { z } from "zod";

// Project Schema
export const projectSchema = z.object({
  title: z
    .string()
    .min(1, "Título é obrigatório")
    .min(3, "Título deve ter pelo menos 3 caracteres"),
  description: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  ownerId: z.number().optional(),
});

export type ProjectFormData = z.infer<typeof projectSchema>;

// Budget Item Schema
export const budgetItemSchema = z.object({
  projectId: z.number().min(1, "Projeto é obrigatório"),
  title: z
    .string()
    .min(1, "Título é obrigatório")
    .min(3, "Título deve ter pelo menos 3 caracteres"),
  amountPlanned: z
    .number()
    .min(0, "Valor deve ser positivo")
    .or(
      z
        .string()
        .regex(/^\d+(\.\d{1,2})?$/, "Valor inválido")
        .transform(Number),
    ),
  category: z.string().optional(),
  notes: z.string().optional(),
  itemType: z.enum(["custeio", "capital"]).default("custeio"),
});

export type BudgetItemFormData = z.infer<typeof budgetItemSchema>;

// Transaction Schema
export const transactionSchema = z.object({
  projectId: z.number().min(1, "Projeto é obrigatório"),
  budgetItemId: z.number().nullable().optional(),
  amount: z
    .number()
    .min(0, "Valor deve ser positivo")
    .or(
      z
        .string()
        .regex(/^\d+(\.\d{1,2})?$/, "Valor inválido")
        .transform(Number),
    ),
  date: z.string().optional(),
  description: z.string().optional(),
  type: z.enum(["expense", "revenue"]).default("expense"),
  recordedById: z.number().optional(),
});

export type TransactionFormData = z.infer<typeof transactionSchema>;

// Login Schema
export const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z
    .string()
    .min(1, "Senha é obrigatória")
    .min(6, "Senha deve ter pelo menos 6 caracteres"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Register Schema
export const registerSchema = z.object({
  name: z
    .string()
    .min(1, "Nome é obrigatório")
    .min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("E-mail inválido"),
  password: z
    .string()
    .min(1, "Senha é obrigatória")
    .min(6, "Senha deve ter pelo menos 6 caracteres"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
