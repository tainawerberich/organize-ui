import axios, { type InternalAxiosRequestConfig } from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5175";

export const USER_STORAGE_KEY = "auth_user";

interface StoredSession {
  accessToken?: string;
  refreshToken?: string;
  [key: string]: unknown;
}

export function readSession(): StoredSession | null {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredSession;
  } catch {
    return null;
  }
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Envia o JWT em todas as requisições
api.interceptors.request.use((config) => {
  const token = readSession()?.accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Em 401, tenta renovar o token uma vez e repete a requisição; se falhar, encerra a sessão
let refreshing: Promise<string | null> | null = null;

async function refreshSession(): Promise<string | null> {
  const session = readSession();
  if (!session?.accessToken || !session.refreshToken) return null;
  try {
    // axios "puro" para não cair no próprio interceptor
    const { data } = await axios.post(`${API_BASE_URL}/Users/refresh`, {
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
    });
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify({ ...session, ...data }));
    return data.accessToken as string;
  } catch {
    return null;
  }
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config as
      | (InternalAxiosRequestConfig & { _retried?: boolean })
      | undefined;

    if (error.response?.status !== 401 || !original || original._retried) {
      return Promise.reject(error);
    }
    // 401 do próprio login/cadastro/refresh é credencial errada, não sessão expirada
    if (/\/Users\/(login|register|refresh)/.test(original.url ?? "")) {
      return Promise.reject(error);
    }

    original._retried = true;
    refreshing ??= refreshSession().finally(() => {
      refreshing = null;
    });
    const newToken = await refreshing;

    if (newToken) {
      original.headers.Authorization = `Bearer ${newToken}`;
      return api(original);
    }

    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.assign("/login");
    return Promise.reject(error);
  },
);
