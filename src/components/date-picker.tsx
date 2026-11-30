"use client";

import { CalendarIcon } from "lucide-react";
import * as React from "react";

import { Calendar } from "@/components/ui/calendar";
import { Field } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ptBR } from "date-fns/locale";

function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

function toIso(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Aceita dd/mm/aaaa digitado
function parseBr(text: string): Date | undefined {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text.trim());
  if (!match) return undefined;
  const date = new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
  return isValidDate(date) && date.getDate() === Number(match[1]) ? date : undefined;
}

function fromIso(iso: string | undefined): Date | undefined {
  if (!iso) return undefined;
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : undefined;
}

interface DatePickerInputProps {
  /** Data no formato aaaa-mm-dd (vazio = sem data) */
  value?: string;
  onChange?: (isoDate: string) => void;
  id?: string;
}

export function DatePickerInput({ value: valueProp = "", onChange, id }: DatePickerInputProps) {
  const [open, setOpen] = React.useState(false);
  const date = fromIso(valueProp);
  const [month, setMonth] = React.useState<Date | undefined>(date);
  const [value, setValue] = React.useState(formatDate(date));

  // Mantém o texto em sincronia se o pai limpar ou trocar a data
  React.useEffect(() => {
    setValue(formatDate(fromIso(valueProp)));
  }, [valueProp]);

  return (
    <Field className="mx-auto w-48">
      <InputGroup>
        <InputGroupInput
          id={id ?? "date-required"}
          value={value}
          placeholder="01/12/2025"
          onChange={(e: any) => {
            const typed = parseBr(e.target.value);
            setValue(e.target.value);
            if (typed) {
              setMonth(typed);
              onChange?.(toIso(typed));
            } else if (e.target.value === "") {
              onChange?.("");
            }
          }}
          onKeyDown={(e: any) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            }
          }}
        />
        <InputGroupAddon align="inline-end">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <InputGroupButton
                id="date-picker"
                variant="ghost"
                size="icon-xs"
                aria-label="Select date"
              >
                <CalendarIcon />
                <span className="sr-only">Select date</span>
              </InputGroupButton>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="end"
              alignOffset={-8}
              sideOffset={10}
            >
              <Calendar
                mode="single"
                selected={date}
                month={month}
                locale={ptBR}
                onMonthChange={setMonth}
                onSelect={(selected) => {
                  setValue(formatDate(selected));
                  onChange?.(selected ? toIso(selected) : "");
                  setOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
