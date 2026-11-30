import { api } from "@/services/api";

export interface Transaction {
  id: number;
  projectId: number;
  budgetItemId?: number | null;
  amount: number;
  date: string;
  description?: string;
  type?: string;
  recordedById?: number;
}

export interface CreateTransactionRequest {
  projectId: number;
  budgetItemId?: number | null;
  amount: number;
  date?: string;
  description?: string;
  type?: string;
  recordedById?: number;
}

export async function getTransactions() {
  const { data } = await api.get<Transaction[]>('/Transactions');
  return data;
}

export async function createTransaction(payload: CreateTransactionRequest) {
  const { data } = await api.post<Transaction>('/Transactions', payload);
  return data;
}
