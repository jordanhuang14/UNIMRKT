"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";

interface ConversationItemProps {
  id: string;
  otherUser: { id: string; full_name: string; avatar_url: string | null };
  lastMessage: string | null;
  unreadCount: number;
}

export function ConversationItem({
  id,
  otherUser,
  lastMessage,
  unreadCount,
}: ConversationItemProps) {
  return (
    <Link
      href={`/messages?conversation=${id}`}
      className="flex items-center gap-3 p-4 hover:bg-gray-50 border-b border-gray-100"
    >
      <Avatar src={otherUser.avatar_url} alt={otherUser.full_name} size="md" fallback={otherUser.full_name} />
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{otherUser.full_name}</p>
        {lastMessage && (
          <p className="text-sm text-gray-500 truncate">{lastMessage}</p>
        )}
      </div>
      {unreadCount > 0 && (
        <span className="shrink-0 w-5 h-5 rounded-full bg-brand-neon text-brand-black text-xs font-semibold flex items-center justify-center">
          {unreadCount}
        </span>
      )}
    </Link>
  );
}
