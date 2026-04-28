import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <p className="text-gray-600 mb-6">
        Welcome back. Here you can see your activity, listings, and messages.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link href="/listings/new">
          <Button variant="primary">Create listing</Button>
        </Link>
        <Link href="/my-listings">
          <Button variant="outline">My listings</Button>
        </Link>
        <Link href="/messages">
          <Button variant="outline">Messages</Button>
        </Link>
        <Link href="/favorites">
          <Button variant="outline" className="inline-flex items-center gap-2">
            <Heart className="w-4 h-4" />
            Favorites
          </Button>
        </Link>
      </div>
    </div>
  );
}
