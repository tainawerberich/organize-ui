import { api } from "@/services/api";
import type { Project } from "@/types/api";

export interface CreateProjectRequest {
  title: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  ownerId?: number;
}

export async function getProjects() {
  try {
    const { data } = await api.get<Project[]>("/Projects");
    return data;
  } catch (error: any) {
    console.error("Erro ao buscar projetos:", error);
    throw error;
  }
}

export async function getProject(id: number) {
  try {
    const { data } = await api.get<Project>(`/Projects/${id}`);
    return data;
  } catch (error: any) {
    console.error(`Erro ao buscar projeto ${id}:`, error);
    throw error;
  }
}

export async function createProject(payload: CreateProjectRequest) {
  try {
    const { data } = await api.post<Project>("/Projects", payload);
    return data;
  } catch (error: any) {
    console.error("Erro ao criar projeto:", error);
    throw error;
  }
}

export async function updateProject(id: number, payload: Partial<CreateProjectRequest>) {
  try {
    const { data } = await api.put<Project>(`/Projects/${id}`, { ...payload, id });
    return data;
  } catch (error: any) {
    console.error(`Erro ao atualizar projeto ${id}:`, error);
    throw error;
  }
}

export async function deleteProject(id: number) {
  try {
    await api.delete(`/Projects/${id}`);
  } catch (error: any) {
    console.error(`Erro ao deletar projeto ${id}:`, error);
    throw error;
  }
}

export type { Project };
