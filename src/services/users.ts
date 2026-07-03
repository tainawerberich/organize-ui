import { api, setAuthToken, clearAuthToken } from "@/services/api";
import type { AuthResponse, User, DashboardMetrics } from "@/types/api";

export interface RegisterUserRequest {
  email: string;
  name: string;
  password: string;
}

export interface LoginUserRequest {
  email: string;
  password: string;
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
  try {
    const { data } = await api.post<AuthResponse>("/Users/register", {
      email,
      name,
      password,
    });
    
    // Store tokens
    setAuthToken(data.accessToken, data.refreshToken);
    
    // Return user info (without tokens)
    return {
      id: data.id,
      email: data.email,
      name: data.name,
      createdAt: data.createdAt,
    };
  } catch (error: any) {
    throw new AuthError(
      error.response?.data?.message || "Falha no registro. Tente novamente."
    );
  }
}

export async function loginUser({ email, password }: LoginUserRequest) {
  try {
    const { data } = await api.post<AuthResponse>('/Users/login', {
      email,
      password,
    });

    // Store tokens
    setAuthToken(data.accessToken, data.refreshToken);

    // Return user info (without tokens)
    return {
      id: data.id,
      email: data.email,
      name: data.name,
      createdAt: data.createdAt,
    };
  } catch (error: any) {
    throw new AuthError(
      error.response?.data?.message || "E-mail ou senha inválidos."
    );
  }
}

export async function logoutUser() {
  clearAuthToken();
}

export async function getDashboardSummary() {
  const { data } = await api.get<DashboardMetrics>('/Dashboard/summary');
  return data;
}

export { type User };

