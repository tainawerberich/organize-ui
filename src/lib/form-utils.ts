import { useCallback, useState } from "react";
import { ZodError } from "zod";
import type { ZodType } from "zod";

/**
 * Helper function to parse Zod errors into a Record<field, message>
 */
export function parseZodErrors(error: ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  error.issues.forEach((issue) => {
    const field = issue.path[0] as string;
    errors[field] = issue.message;
  });
  return errors;
}

/**
 * Custom hook for handling form validation with Zod schemas
 */
export function useFormValidation() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  const validateForm = useCallback(
    <T>(schema: ZodType<any>, data: unknown): T | null => {
      try {
        clearErrors();
        return schema.parse(data) as T;
      } catch (error) {
        if (error instanceof ZodError) {
          setErrors(parseZodErrors(error));
        }
        return null;
      }
    },
    [clearErrors],
  );

  return { errors, setErrors, clearErrors, validateForm };
}
