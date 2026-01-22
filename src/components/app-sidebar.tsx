"use client";

import * as React from "react";
import {
  Goal,
  Github,
  Linkedin,
  Twitter,
  Globe,
  Sparkles,
  Activity,
  House,
  History,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import { AppBrand } from "./app-brand";
import { Links } from "@/config/links.config";
import { useAppUser } from "@/hooks/useAppUser";

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAppUser();

  /* ---------------- App Routes ---------------- */
  const navMain = [
    {
      title: "Dashboard",
      url: Links.routes.dashboard,
      icon: House,
    },
    {
      title: "Log Metrics",
      url: Links.routes.metrics,
      icon: Activity,
    },
    {
      title: "Goals",
      url: Links.routes.goals,
      icon: Goal,
    },
    {
      title: "AI Tips",
      url: Links.routes.tips,
      icon: Sparkles,
    },
    {
      title: "History ",
      url: Links.routes.history,
      icon: History,
    },
  ];

  /* ---------------- External Links ---------------- */
  const externalLinks = [
    {
      name: "Website",
      url: Links.website,
      icon: Globe,
    },
    {
      name: "GitHub",
      url: Links.github,
      icon: Github,
    },
    {
      name: "LinkedIn",
      url: Links.linkedin,
      icon: Linkedin,
    },
    {
      name: "X (Twitter)",
      url: Links.twitter,
      icon: Twitter,
    },
  ];

  const fullName =
    user?.firstName || user?.lastName
      ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim()
      : "Guest";

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <AppBrand />
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={navMain} />
        <NavProjects projects={externalLinks} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser
          user={{
            name:
              user?.firstName || user?.lastName
                ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim()
                : "Guest",
            email: user?.email ?? "guest@example.com",
            avatar: user?.profilePicture ?? "/avatars/default.png",
            initials: user?.initials ?? "U",
          }}
        />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
