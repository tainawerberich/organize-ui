import { api } from "@/services/api";

export interface BudgetItem {
  id: number;
  projectId: number;
  title: string;
  amountPlanned: number;
  category?: string;
  notes?: string;
  itemType?: string;
}

export interface CreateBudgetItemRequest {
  projectId: number;
  title: string;
  amountPlanned: number;
  category?: string;
  notes?: string;
  itemType?: string;
}

export async function getBudgetItems() {
  const { data } = await api.get<BudgetItem[]>('/BudgetItems');
  return data;
}

export async function createBudgetItem(payload: CreateBudgetItemRequest) {
  const { data } = await api.post<BudgetItem>('/BudgetItems', payload);
  return data;
}
