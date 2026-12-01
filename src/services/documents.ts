import { api } from "@/services/api";

export interface ProjectDocument {
  id: number;
  filename: string;
  url?: string | null;
  hasFile: boolean;
  uploadedBy?: number | null;
  uploadedAt: string;
}

export async function getDocuments(projectId: number) {
  const { data } = await api.get<ProjectDocument[]>(
    `/Projects/${projectId}/documents`,
  );
  return data;
}

// Registro só com metadados e/ou link externo
export async function createDocument(
  projectId: number,
  payload: { filename: string; url?: string },
) {
  const { data } = await api.post<ProjectDocument>(
    `/Projects/${projectId}/documents`,
    payload,
  );
  return data;
}

// Upload real do arquivo (multipart/form-data)
export async function uploadDocument(projectId: number, file: File) {
  const form = new FormData();
  form.append("file", file);
  const { data } = await api.post<ProjectDocument>(
    `/Projects/${projectId}/documents/upload`,
    form,
    { headers: { "Content-Type": "multipart/form-data" } },
  );
  return data;
}

export async function deleteDocument(projectId: number, documentId: number) {
  await api.delete(`/Projects/${projectId}/documents/${documentId}`);
}

// O download exige o token, então busca como blob e dispara o salvamento
export async function downloadDocument(
  projectId: number,
  documentId: number,
  filename: string,
) {
  const { data } = await api.get<Blob>(
    `/Projects/${projectId}/documents/${documentId}/download`,
    { responseType: "blob" },
  );
  const href = URL.createObjectURL(data);
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(href);
}
