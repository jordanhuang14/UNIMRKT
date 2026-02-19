"use client";

import { useAuth } from "@/lib/hooks/useAuth";
import type { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/Logo";
import { Menu, Search, PlusCircle, LogOut, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { MobileNav } from "./MobileNav";
import Link from "next/link";

export function Header() {
  const { user, loading, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function getInitials(u: User): string {
    const fullName = u.user_metadata?.full_name as string | undefined;
    if (fullName?.trim()) {
      const parts = fullName.trim().split(/\s+/);
      if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      }
      return fullName.slice(0, 2).toUpperCase();
    }
    const email = u.email ?? "";
    const local = email.split("@")[0] ?? "";
    return local.slice(0, 2).toUpperCase() || "?";
  }

  return (
    <header className="sticky top-0 z-50 bg-brand-black border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Logo size="md" variant="dark" />

          <div className="hidden md:flex max-w-md mx-4 shrink-0">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none" />
              <input
                type="search"
                placeholder="Search listings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-lg bg-white/10 text-white placeholder:text-white/60 border border-white/20 font-space font-medium focus:ring-2 focus:ring-white/40 focus:ring-offset-0 focus:outline-none focus:border-white/40 transition-all"
              />
            </div>
          </div>

          <div className="hidden md:block flex-1" aria-hidden />
          <nav className="hidden md:flex items-center gap-4 shrink-0">
            <Link href="/listings">
              <Button variant="outline" size="sm" className="border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white/60">Browse</Button>
            </Link>
            <Link href="/listings/new">
              <Button variant="outline" size="sm" className="flex items-center gap-1 border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white/60">
                <PlusCircle className="w-4 h-4" /> Sell
              </Button>
            </Link>
            {!loading && (
              user ? (
                <div className="flex items-center gap-2">
                  <div className="relative flex items-center gap-1" ref={accountRef}>
                    <button
                      type="button"
                      onClick={() => setAccountOpen((o) => !o)}
                      aria-expanded={accountOpen}
                      aria-haspopup="true"
                      className="flex items-center gap-1.5 rounded-lg pr-1 py-1 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-brand-black shrink-0"
                    >
                      <span className="relative block w-9 h-9 rounded-full bg-white/20 text-white flex items-center justify-center font-space font-semibold text-sm border border-white/40 shrink-0">
                        {getInitials(user)}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-white transition-transform ${accountOpen ? "rotate-180" : ""}`}
                        strokeWidth={2.5}
                      />
                    </button>
                    {accountOpen && (
                      <div
                        className="absolute right-0 top-full z-50 mt-1 bg-brand-black border-2 border-brand-black rounded-lg shadow-lg min-w-[180px] overflow-hidden"
                        role="menu"
                      >
                        <Link
                          href="/profile"
                          className="block w-full px-4 py-2 text-sm font-space font-medium text-white hover:bg-gray-800 text-left rounded-t-lg"
                          onClick={() => setAccountOpen(false)}
                        >
                          Your profile
                        </Link>
                        <Link
                          href="/my-listings"
                          className="block w-full px-4 py-2 text-sm font-space font-medium text-white hover:bg-gray-800 text-left"
                          onClick={() => setAccountOpen(false)}
                        >
                          My listings
                        </Link>
                        <Link
                          href="/messages"
                          className="block w-full px-4 py-2 text-sm font-space font-medium text-white hover:bg-gray-800 text-left"
                          onClick={() => setAccountOpen(false)}
                        >
                          Messages
                        </Link>
                        <Link
                          href="/saved-listings"
                          className="block w-full px-4 py-2 text-sm font-space font-medium text-white hover:bg-gray-800 text-left"
                          onClick={() => setAccountOpen(false)}
                        >
                          Saved listings
                        </Link>
                        <Link
                          href="/transactions"
                          className="block w-full px-4 py-2 text-sm font-space font-medium text-white hover:bg-gray-800 text-left"
                          onClick={() => setAccountOpen(false)}
                        >
                          Transactions
                        </Link>
                        <Link
                          href="/support"
                          className="block w-full px-4 py-2 text-sm font-space font-medium text-white hover:bg-gray-800 text-left"
                          onClick={() => setAccountOpen(false)}
                        >
                          Support
                        </Link>
                        <Link
                          href="/settings"
                          className="block w-full px-4 py-2 text-sm font-space font-medium text-white hover:bg-gray-800 text-left"
                          onClick={() => setAccountOpen(false)}
                        >
                          Settings
                        </Link>
                        <button
                          type="button"
                          role="menuitem"
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm font-space font-medium text-white hover:bg-gray-800 text-left rounded-b-lg"
                          onClick={() => {
                            signOut();
                            setAccountOpen(false);
                          }}
                        >
                          <LogOut className="w-4 h-4 shrink-0" />
                          Log out
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <Link href="/login">
                  <Button variant="outline" size="sm" className="border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white/60">Sign In</Button>
                </Link>
              )
            )}
          </nav>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition text-white"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
