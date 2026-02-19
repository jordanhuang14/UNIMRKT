import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">
        <div>
          <Logo size="sm" showDot={false} variant="dark" />
          <p className="mt-2 text-sm">Student marketplace. Buy and sell with verified students.</p>
        </div>
        <nav className="flex flex-wrap gap-6 font-space text-sm font-medium">
          <Link href="/about" className="hover:text-white transition">About</Link>
          <Link href="/terms" className="hover:text-white transition">Terms</Link>
          <Link href="/privacy" className="hover:text-white transition">Privacy</Link>
          <Link href="/contact" className="hover:text-white transition">Contact</Link>
        </nav>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-gray-800 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} UNIMRKT. All rights reserved.
      </div>
    </footer>
  );
}
