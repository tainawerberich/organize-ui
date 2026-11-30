"use client";

import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useAuth } from "@/contexts/auth-context";
import { FrameIcon, GalleryVerticalEndIcon } from "lucide-react";

const data = {
  teams: [
    {
      name: "Organize",
      logo: <GalleryVerticalEndIcon />,
      plan: "Projetos de pesquisa",
    },
  ],
  navMain: [
    {
      title: "Projetos",
      url: "#",
      icon: <FrameIcon />,
      isActive: true,
      items: [
        { title: "Meus projetos", url: "/projects" },
        { title: "Adicionar novo projeto", url: "/projects/new" },
        { title: "Adicionar novo item", url: "/budget/new" },
        { title: "Nova transação", url: "/transactions/new" },
        { title: "Dashboard", url: "/dashboard" },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const user = useAuth();
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          user={{
            name: user.user?.name ?? "",
            email: user.user?.email ?? "",
          }}
        />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
