"use client";

import { useUserData } from "@/hooks/useUserData";

export default function OnboardingPage() {
  const user = useUserData();
  const username = user.userData?.firstName || "User";
  return (
    <main className="flex h-screen flex-col items-center justify-center">
      <h1>Onboarding Page</h1>
      <p>
        Welcome {username} to the onboarding process! Follow the steps to get
        started.
      </p>
    </main>
  );
}
