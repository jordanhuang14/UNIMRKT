"use client";

import Link from "next/link";
import { useAuth } from "@/lib/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { X, LogOut } from "lucide-react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const { user, signOut } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div className="fixed right-0 top-0 bottom-0 w-64 glass shadow-xl p-4">
        <button
          type="button"
          className="p-2 rounded-lg hover:bg-gray-100 transition mb-4"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
        <nav className="flex flex-col gap-2">
          <Link href="/listings" onClick={onClose} className="py-2 font-medium">Browse</Link>
          <Link href="/listings/new" onClick={onClose} className="py-2 font-medium">Sell</Link>
          <Link href="/messages" onClick={onClose} className="py-2 font-medium">Messages</Link>
          {user ? (
            <>
              <Link href="/dashboard" onClick={onClose} className="py-2 font-medium">Dashboard</Link>
              <Link href="/profile" onClick={onClose} className="py-2 font-medium">Profile</Link>
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="px-2 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">Settings</div>
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    onClose();
                  }}
                  className="flex items-center gap-2 w-full py-2 font-medium text-left hover:text-brand-coral transition"
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                  Log out
                </button>
              </div>
            </>
          ) : (
            <Link href="/login" onClick={onClose}>
              <Button variant="primary" size="sm" className="w-full">Sign In</Button>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
