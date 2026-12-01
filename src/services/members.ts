import { api } from "@/services/api";

export interface ProjectMember {
  id: number;
  userId: number;
  name: string;
  email: string;
  role: string;
  joinedAt: string;
}

export async function getMembers(projectId: number) {
  const { data } = await api.get<ProjectMember[]>(
    `/Projects/${projectId}/members`,
  );
  return data;
}

export async function addMember(
  projectId: number,
  payload: { email: string; role: string },
) {
  const { data } = await api.post<ProjectMember>(
    `/Projects/${projectId}/members`,
    payload,
  );
  return data;
}

export async function removeMember(projectId: number, memberId: number) {
  await api.delete(`/Projects/${projectId}/members/${memberId}`);
}
