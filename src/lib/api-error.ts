import { isAxiosError } from "axios";

import { AuthError } from "@/services/users";

export function getApiErrorMessage(error: unknown, fallback: string) {
  if (error instanceof AuthError) {
    return error.message;
  }

  if (isAxiosError(error)) {
    const data = error.response?.data as {
      title?: string;
      message?: string;
      errors?: Record<string, string[]>;
    };

    if (typeof error.response?.data === "string") {
      if (error.response.data.includes("Duplicate entry")) {
        return "Este e-mail já está cadastrado.";
      }
    }

    if (data?.errors) {
      return Object.values(data.errors).flat().join(" ");
    }

    return data?.message ?? data?.title ?? error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
