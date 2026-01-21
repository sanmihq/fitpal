"use client";

import { useUserData } from "@/hooks/useUserData";

export default function DashboardPage() {
  const user = useUserData();
  const username = user.userData?.firstName || "User";
  return (
    <main className="flex h-screen flex-col items-center justify-center">
      <h1>Dashboard Page</h1>
      <p>
        Welcome {username} to the dashboard! Here you can manage your settings
      </p>
    </main>
  );
}
