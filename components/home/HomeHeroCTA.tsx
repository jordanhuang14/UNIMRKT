"use client";

import Link from "next/link";
import { useAuth } from "@/lib/hooks/useAuth";
import { Button } from "@/components/ui/Button";

export function HomeHeroCTA() {
  const { user, loading } = useAuth();

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Link href="/listings">
        <Button variant="neon" size="lg" className="bg-sky-400 hover:bg-sky-500 text-white border-0">
          Browse listings
        </Button>
      </Link>
      {!loading && !user && (
        <Link href="/signup">
          <Button variant="outline" size="lg">
            Sign up
          </Button>
        </Link>
      )}
    </div>
  );
}
