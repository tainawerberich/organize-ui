import { api } from "@/services/api";
import type { BudgetItem } from "@/types/api";

export interface CreateBudgetItemRequest {
  projectId: number;
  title: string;
  amountPlanned: number;
  category?: string;
  notes?: string;
  itemType?: 'custeio' | 'capital';
}

export async function getBudgetItems() {
  try {
    const { data } = await api.get<BudgetItem[]>('/BudgetItems');
    return data;
  } catch (error: any) {
    console.error("Erro ao buscar itens de orçamento:", error);
    throw error;
  }
}

export async function getBudgetItem(id: number) {
  try {
    const { data } = await api.get<BudgetItem>(`/BudgetItems/${id}`);
    return data;
  } catch (error: any) {
    console.error(`Erro ao buscar item de orçamento ${id}:`, error);
    throw error;
  }
}

export async function getBudgetItemsByProject(projectId: number) {
  try {
    const items = await getBudgetItems();
    return items.filter(item => item.projectId === projectId);
  } catch (error: any) {
    console.error(`Erro ao buscar itens de orçamento do projeto ${projectId}:`, error);
    throw error;
  }
}

export async function createBudgetItem(payload: CreateBudgetItemRequest) {
  try {
    const { data } = await api.post<BudgetItem>('/BudgetItems', payload);
    return data;
  } catch (error: any) {
    console.error("Erro ao criar item de orçamento:", error);
    throw error;
  }
}

export async function updateBudgetItem(id: number, payload: Partial<CreateBudgetItemRequest>) {
  try {
    const { data } = await api.put<BudgetItem>(`/BudgetItems/${id}`, { ...payload, id });
    return data;
  } catch (error: any) {
    console.error(`Erro ao atualizar item de orçamento ${id}:`, error);
    throw error;
  }
}

export async function deleteBudgetItem(id: number) {
  try {
    await api.delete(`/BudgetItems/${id}`);
  } catch (error: any) {
    console.error(`Erro ao deletar item de orçamento ${id}:`, error);
    throw error;
  }
}

