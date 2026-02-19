"use client";

import { useAuth } from "@/lib/hooks/useAuth";
import { HomeHeroLoggedOut } from "./HomeHeroLoggedOut";
import { HomeHeroCTA } from "./HomeHeroCTA";

export function HomeHeroSection() {
  const { user, loading } = useAuth();

  if (!loading && !user) {
    return <HomeHeroLoggedOut />;
  }

  return (
    <section className="relative py-20 px-4 md:py-28 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-banner.png')" }}
        aria-hidden
      />
      <div className="absolute inset-0 gradient-mesh" aria-hidden />
      <div className="absolute inset-0 bg-white/40" aria-hidden />
      <div className="relative max-w-4xl mx-auto text-center">
        <h1 className="font-clash text-5xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight">
          <span className="text-brand-black">BUY. SELL. REPEAT.</span>
          <br />
          <span className="font-script text-brand-black">ON CAMPUS.</span>
        </h1>
        <div className="mb-10" />
        <HomeHeroCTA />
      </div>
    </section>
  );
}
