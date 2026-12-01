import { api } from "@/services/api";
import type { Transaction } from "@/types/api";

export interface CreateTransactionRequest {
  projectId: number;
  budgetItemId?: number | null;
  amount: number;
  date?: string;
  description?: string;
  type?: 'expense' | 'revenue';
  recordedById?: number;
}

export async function getTransactions() {
  try {
    const { data } = await api.get<Transaction[]>('/Transactions');
    return data;
  } catch (error: any) {
    console.error("Erro ao buscar transações:", error);
    throw error;
  }
}

export async function getTransaction(id: number) {
  try {
    const { data } = await api.get<Transaction>(`/Transactions/${id}`);
    return data;
  } catch (error: any) {
    console.error(`Erro ao buscar transação ${id}:`, error);
    throw error;
  }
}

export async function getTransactionsByProject(projectId: number) {
  try {
    const transactions = await getTransactions();
    return transactions.filter(t => t.projectId === projectId);
  } catch (error: any) {
    console.error(`Erro ao buscar transações do projeto ${projectId}:`, error);
    throw error;
  }
}

export async function createTransaction(payload: CreateTransactionRequest) {
  try {
    const { data } = await api.post<Transaction>('/Transactions', payload);
    return data;
  } catch (error: any) {
    console.error("Erro ao criar transação:", error);
    throw error;
  }
}

export async function updateTransaction(id: number, payload: Partial<CreateTransactionRequest>) {
  try {
    const { data } = await api.put<Transaction>(`/Transactions/${id}`, { ...payload, id });
    return data;
  } catch (error: any) {
    console.error(`Erro ao atualizar transação ${id}:`, error);
    throw error;
  }
}

export async function deleteTransaction(id: number) {
  try {
    await api.delete(`/Transactions/${id}`);
  } catch (error: any) {
    console.error(`Erro ao deletar transação ${id}:`, error);
    throw error;
  }
}

