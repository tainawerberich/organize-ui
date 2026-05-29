import { api } from "@/services/api";

export interface User {
  id: number;
  email: string;
  name: string;
  passwordHash: string;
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

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthError";
  }
}

export async function getUsers() {
  const { data } = await api.get<User[]>("/Users");
  return data;
}

export async function registerUser({
  email,
  name,
  password,
}: RegisterUserRequest) {
  const { data } = await api.post<User>("/Users", {
    email,
    name,
    passwordHash: password,
  });
  return data;
}

export async function loginUser({ email, password }: LoginUserRequest) {
  const users = await getUsers();
  const user = users.find(
    (item) => item.email.toLowerCase() === email.toLowerCase(),
  );

  if (!user || user.passwordHash !== password) {
    throw new AuthError("E-mail ou senha inválidos.");
  }

  return user;
}
