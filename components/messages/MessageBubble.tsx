"use client";

import { formatRelativeTime } from "@/lib/utils/formatting";

interface MessageBubbleProps {
  content: string;
  isOwn: boolean;
  createdAt: string;
}

export function MessageBubble({ content, isOwn, createdAt }: MessageBubbleProps) {
  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2 ${
          isOwn ? "bg-brand-neon text-brand-black" : "bg-gray-200 text-gray-900"
        }`}
      >
        <p className="text-sm">{content}</p>
        <p className={`text-xs mt-1 ${isOwn ? "text-brand-black/70" : "text-gray-500"}`}>
          {formatRelativeTime(createdAt)}
        </p>
      </div>
    </div>
  );
}
