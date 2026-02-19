"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    supabase.auth.getUser().then(({ data: { user: u } }) => {
      setUser(u ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data;
    },
    [supabase.auth]
  );

  const signUp = useCallback(
    async (email: string, password: string, options?: { full_name?: string }) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: options },
      });
      if (error) throw error;
      return data;
    },
    [supabase.auth]
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, [supabase.auth]);

  const updateProfile = useCallback(
    async (updates: { full_name?: string; avatar_url?: string }) => {
      const { data, error } = await supabase.auth.updateUser({ data: updates });
      if (error) throw error;
      return data;
    },
    [supabase.auth]
  );

  return { user, loading, signIn, signUp, signOut, updateProfile };
}
