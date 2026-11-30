"use client";

import * as React from "react";

import { NavMain, type NavGroup } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useAuth } from "@/contexts/auth-context";
import {
  FolderKanbanIcon,
  LayoutDashboardIcon,
  PiggyBankIcon,
  ReceiptIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

const groups: NavGroup[] = [
  {
    label: "Visão geral",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: <LayoutDashboardIcon /> },
    ],
  },
  {
    label: "Gestão financeira",
    items: [
      { title: "Projetos", url: "/projects", icon: <FolderKanbanIcon /> },
      { title: "Itens de orçamento", url: "/budget", icon: <PiggyBankIcon /> },
      { title: "Transações", url: "/transactions", icon: <ReceiptIcon /> },
    ],
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAuth();

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild tooltip="Organize">
              <Link to="/dashboard">
                <img
                  src="/logo.png"
                  alt=""
                  className="size-8 rounded-lg object-contain"
                />
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Organize</span>
                  <span className="truncate text-xs text-muted-foreground">
                    Projetos de pesquisa
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain groups={groups} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={{ name: user?.name ?? "", email: user?.email ?? "" }} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
