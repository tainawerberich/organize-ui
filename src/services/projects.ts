import { api } from "@/services/api";

export interface Project {
  id: number;
  title: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  ownerId?: number;
  createdAt?: string;
}

export interface CreateProjectRequest {
  title: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  ownerId?: number;
}

export async function getProjects() {
  const { data } = await api.get<Project[]>("/Projects");
  return data;
}

export async function createProject(payload: CreateProjectRequest) {
  const { data } = await api.post<Project>("/Projects", payload);
  return data;
}

export async function deleteProject(id: number) {
  await api.delete(`/Projects/${id}`);
}
