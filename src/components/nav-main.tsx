import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

export interface NavGroup {
  label: string;
  items: { title: string; url: string; icon: ReactNode }[];
}

export function NavMain({ groups }: { groups: NavGroup[] }) {
  const { pathname } = useLocation();

  // Ativo = rota exata ou subrota. "/projects" não acende em "/projects/new"
  // quando existe outro item de menu mais específico para a rota atual.
  const matches = (url: string) =>
    pathname === url || pathname.startsWith(url + "/");
  const allUrls = groups.flatMap((g) => g.items.map((i) => i.url));
  const isActive = (url: string) =>
    matches(url) &&
    !allUrls.some((u) => u !== url && u.length > url.length && matches(u));

  return (
    <>
      {groups.map((group) => (
        <SidebarGroup key={group.label}>
          <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
          <SidebarMenu>
            {group.items.map((item) => (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(item.url)}
                  tooltip={item.title}
                >
                  <Link to={item.url}>
                    {item.icon}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </>
  );
}
