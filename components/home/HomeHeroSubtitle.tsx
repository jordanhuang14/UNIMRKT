"use client";

import { useAuth } from "@/lib/hooks/useAuth";

export function HomeHeroSubtitle() {
  const { user, loading } = useAuth();

  if (loading || user) return null;

  return (
    <p className="font-space font-normal text-xl text-brand-black mb-10 max-w-2xl mx-auto [text-shadow:0_1px_2px_rgba(255,255,255,0.9),0_0_8px_rgba(255,255,255,0.8)]">
      Class materials, tech, hobby gear, and more. All from verified university students.
    </p>
  );
}
