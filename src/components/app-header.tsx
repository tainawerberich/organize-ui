import { ThemeToggle } from "@/components/theme-toggle";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useLocation } from "react-router-dom";

const TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/projects": "Projetos",
  "/projects/new": "Novo projeto",
  "/budget": "Itens de orçamento",
  "/budget/new": "Novo item de orçamento",
  "/transactions": "Transações",
  "/transactions/new": "Nova transação",
};

export function AppHeader() {
  const { pathname } = useLocation();

  const title =
    TITLES[pathname] ??
    (/^\/projects\/\d+$/.test(pathname)
      ? "Detalhes do projeto"
      : /\/edit$/.test(pathname)
        ? "Editar"
        : "Organize");

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <SidebarTrigger className="-ml-1" />
      <Separator
        orientation="vertical"
        className="mr-1 data-[orientation=vertical]:h-4"
      />
      <p className="text-sm font-medium">{title}</p>
      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </header>
  );
}
