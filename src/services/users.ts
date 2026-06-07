import { api } from "@/services/api";

export interface User {
  id: number;
  email: string;
  name: string;
  createdAt: string;
}

export interface RegisterUserRequest {
  email: string;
  name: string;
  password: string;
}

export interface LoginUserRequest {
  email: string;
  password: string;
}

export interface DashboardSummary {
  projectsCount: number;
  transactionsCount: number;
  totalPlanned: number;
  totalRealized: number;
}

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthError";
  }
}

export async function getUsers() {
  const { data } = await api.get<User[]>('/Users');
  return data;
}

export async function registerUser({
  email,
  name,
  password,
}: RegisterUserRequest) {
  const { data } = await api.post<User>("/Users/register", {
    email,
    name,
    password,
  });
  return data;
}

export async function loginUser({ email, password }: LoginUserRequest) {
  const { data } = await api.post<User>('/Users/login', { email, password });
  return data;
}

export async function getDashboardSummary() {
  const { data } = await api.get<DashboardSummary>('/Dashboard/summary');
  return data;
}
