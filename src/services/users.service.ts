import { api } from "@/services/api";

export interface User {
  id: number;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
}

export async function getUsers() {
  const { data } = await api.get<User[]>("/Users");
  console.log(data);
  return data;
}
