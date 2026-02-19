"use client";

import Link from "next/link";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { Button } from "@/components/ui/Button";

export function HomeHeroLoggedOut() {
  return (
    <HeroGeometric
      title1="BUY. SELL. REPEAT."
      title2="ON CAMPUS."
      subtitle="Class materials, tech, hobby gear, and more. All from verified university students."
    >
      <Link href="/listings">
        <Button variant="neon" size="lg" className="bg-sky-400 hover:bg-sky-500 text-white border-0">
          Browse listings
        </Button>
      </Link>
      <Link href="/signup">
        <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 hover:text-white">
          Sign up
        </Button>
      </Link>
    </HeroGeometric>
  );
}
