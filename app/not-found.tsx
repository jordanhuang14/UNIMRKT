import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
      <p className="text-gray-600 mb-6">This page could not be found.</p>
      <Link href="/">
        <Button variant="primary">Go home</Button>
      </Link>
    </div>
  );
}
