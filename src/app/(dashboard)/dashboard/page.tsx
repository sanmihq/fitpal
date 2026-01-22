"use client";

import { Button } from "@/components/ui/button";
import { useAppUser } from "@/hooks/useAppUser";
import { Activity } from "lucide-react";

export default function DashboardPage() {
  const { user, loading, error } = useAppUser();

  if (loading) {
    return (
      <main className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex h-screen items-center justify-center">
        <p className="text-red-500">{error}</p>
      </main>
    );
  }

  const username = user?.firstName ?? "User";

  return (
    <div className="">
      <p>
        Welcome {username} to the dashboard! Here you can manage your settings.
      </p>
    </div>
  );
}
