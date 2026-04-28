"use client";

import { useAuth } from "@/lib/hooks/useAuth";
import { HomeHeroLoggedOut } from "./HomeHeroLoggedOut";
import { HomeHeroCTA } from "./HomeHeroCTA";

export function HomeHeroSection() {
  const { user, loading } = useAuth();

  if (!loading && !user) {
    return <HomeHeroLoggedOut />;
  }

  const firstName =
    (user?.user_metadata?.full_name as string | undefined)?.split(" ")[0] ??
    user?.email?.split("@")[0];

  return (
    <section className="relative overflow-hidden bg-brand-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-indigo-300/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-32 h-[28rem] w-[28rem] rounded-full bg-rose-300/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.6),rgba(255,255,255,0))]"
      />

      <div className="relative py-20 px-4 md:py-28">
        <div className="max-w-4xl mx-auto text-center">
          {firstName && (
            <span className="inline-block mb-5 text-xs font-space uppercase tracking-[0.25em] text-gray-500">
              Welcome back, {firstName}
            </span>
          )}
          <h1 className="font-clash text-5xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-brand-black to-brand-black/80">
              BUY. SELL. REPEAT.
            </span>
            <br />
            <span className="font-space bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-brand-black/90 to-rose-500">
              ON CAMPUS.
            </span>
          </h1>
          <p className="font-space text-base md:text-lg text-gray-600 mt-6 mb-10 max-w-xl mx-auto">
            Your campus marketplace. Pick up where you left off or list something new.
          </p>
          <HomeHeroCTA />
        </div>
      </div>
    </section>
  );
}
