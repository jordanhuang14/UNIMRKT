"use client";

import { Avatar } from "@/components/ui/Avatar";

interface ProfileHeaderProps {
  userId: string | null;
  fullName?: string;
  avatarUrl?: string | null;
  university?: string | null;
}

export function ProfileHeader({
  userId,
  fullName = "User",
  avatarUrl = null,
  university = null,
}: ProfileHeaderProps) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200">
      <Avatar src={avatarUrl} alt={fullName} size="lg" fallback={fullName} />
      <div>
        <h2 className="text-xl font-semibold">{fullName}</h2>
        {university && <p className="text-gray-600">{university}</p>}
      </div>
    </div>
  );
}
