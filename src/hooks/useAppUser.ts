"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";

interface AppUser {
  id: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  profilePicture: string | null;
  initials: string;
}

const getInitials = (firstName?: string | null, lastName?: string | null) => {
  const first = firstName?.[0] ?? "";
  const last = lastName?.[0] ?? "";
  const initials = `${first}${last}`.toUpperCase();

  return initials || "U";
};

export const useAppUser = () => {
  const { user: authUser, isLoaded } = useUser();

  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoaded) return;

    if (!authUser) {
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        setLoading(true);

        const res = await fetch(`/api/users/${authUser.id}`);

        if (res.status === 404) {
          // Webhook hasn’t created the user yet
          setUser(null);
          setError(null);
          return;
        }

        if (!res.ok) {
          throw new Error(`Failed to fetch user (${res.status})`);
        }

        const data = (await res.json()) as Omit<AppUser, "initials">;

        const initials = getInitials(data.firstName, data.lastName);

        setUser({
          ...data,
          initials,
        });

        setError(null);
      } catch (err: any) {
        console.error("Error fetching app user:", err);
        setError(err.message ?? "Failed to load user");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [authUser, isLoaded]);

  return { user, loading, error };
};
