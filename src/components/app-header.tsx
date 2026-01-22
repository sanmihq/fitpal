"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Activity, Plus, Target, User } from "lucide-react";
import { Links } from "@/config/links.config";

const pageDetails: Record<
  string,
  {
    title: string;
    subtitle?: string;
    actionLabel?: string;
    actionIcon?: React.ReactNode;
  }
> = {
  [Links.routes.dashboard]: {
    title: "Dashboard",
    subtitle: "Welcome back! Here's your health overview.",
    actionLabel: "Log Metrics",
    actionIcon: <Activity className="mr-1 h-4 w-4" />,
  },
  [Links.routes.metrics]: {
    title: "Log Metrics",
    subtitle: "Track your health metrics over time",
    actionLabel: "New Entry",
    actionIcon: <Plus className="mr-1 h-4 w-4" />,
  },
  [Links.routes.goals]: {
    title: "Goals",
    subtitle: "Your health and fitness goals",
    actionLabel: "Add Goal",
    actionIcon: <Target className="mr-1 h-4 w-4" />,
  },
  [Links.routes.profile]: {
    title: "Profile",
    subtitle: "Manage your account",
    actionLabel: "Edit Profile",
    actionIcon: <User className="mr-1 h-4 w-4" />,
  },
  [Links.routes.onboarding]: {
    title: "Welcome",
    subtitle: "Get started with FitPal",
  },
};

export function AppHeader() {
  const pathname = usePathname();
  const page = pageDetails[pathname] ||
    Object.entries(pageDetails).find(([key]) =>
      pathname.startsWith(key),
    )?.[1] || { title: "Overview", subtitle: "" };

  return (
    <header className="bg-background/90 sticky top-0 z-50 border-b">
      <div className="flex h-16 items-center justify-between gap-4 px-4">
        {/* Left: Sidebar trigger + page title/subtitle */}
        <div className="flex items-center gap-4">
          <SidebarTrigger className="-ml-1" />

          <Separator
            orientation="vertical"
            className="h-6 data-[orientation=vertical]:h-6"
          />

          <div className="flex flex-col">
            <h1 className="text-md leading-none font-semibold sm:text-lg">
              {page.title}
            </h1>
            {page.subtitle && (
              <span className="text-muted-foreground hidden text-sm sm:block">
                {page.subtitle}
              </span>
            )}
          </div>
        </div>

        {/* Right: Page-specific action button */}
        {page.actionLabel && (
          <Button variant="outline" size="sm">
            {page.actionIcon}
            {page.actionLabel}
          </Button>
        )}
      </div>
    </header>
  );
}
