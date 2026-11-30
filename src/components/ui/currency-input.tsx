import { cn } from "@/lib/utils";
import * as React from "react";

interface CurrencyInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  currency?: string;
}

// Format number to Brazilian currency format (12500 -> 12.500,00)
const formatCurrency = (value: string | number): string => {
  const numStr = String(value).replace(/\D/g, "");
  if (!numStr) return "";

  const num = parseInt(numStr, 10);
  const formatted = (num / 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return formatted;
};

// Convert formatted value back to raw number (12.500,00 -> 12500)
const unformatCurrency = (value: string): string => {
  return value.replace(/\./g, "").replace(",", ".");
};

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ className, currency = "R$", value, onChange, ...props }, ref) => {
    const [displayValue, setDisplayValue] = React.useState<string>(() =>
      formatCurrency(String(value || "")),
    );

    React.useEffect(() => {
      setDisplayValue(formatCurrency(String(value || "")));
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const input = e.target.value;

      // Only allow digits and comma
      const filtered = input.replace(/[^\d,]/g, "");

      // Format the value
      const formatted = formatCurrency(filtered.replace(",", ""));
      setDisplayValue(formatted);

      // Create a synthetic event with the unformatted value for the parent
      const syntheticEvent = {
        ...e,
        target: {
          ...e.target,
          value: unformatCurrency(formatted),
        },
      } as React.ChangeEvent<HTMLInputElement>;

      onChange?.(syntheticEvent);
    };

    return (
      <div className="relative w-full">
        <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-base text-muted-foreground">
          {currency}
        </span>
        <input
          type="text"
          inputMode="decimal"
          data-slot="currency-input"
          ref={ref}
          value={displayValue}
          onChange={handleChange}
          className={cn(
            "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent py-1 pl-10 pr-2.5 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
            className,
          )}
          {...props}
        />
      </div>
    );
  },
);

CurrencyInput.displayName = "CurrencyInput";

export { CurrencyInput };
