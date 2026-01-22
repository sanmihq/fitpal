"use client";

import { useAppUser } from "@/hooks/useAppUser";

export default function OnboardingPage() {
  const { user, loading } = useAppUser();

  if (loading) {
    return (
      <main className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </main>
    );
  }

  const name = user?.firstName ?? "User";

  return (
    <main className="flex h-screen flex-col items-center justify-center">
      <h1>Onboarding Page</h1>
      <p>
        Welcome {name} to the onboarding process! Follow the steps to get
        started.
      </p>
    </main>
  );
}
