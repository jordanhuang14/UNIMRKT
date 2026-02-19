"use client";

import { MessageBubble } from "./MessageBubble";
import { MessageInput } from "./MessageInput";

export function MessageThread() {
  const messages: Array<{ id: string; content: string; isOwn: boolean; created_at: string }> = [];

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 text-gray-500 text-sm">
        Select a conversation or start a new one from a listing.
      </div>
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {messages.map((m) => (
          <MessageBubble key={m.id} content={m.content} isOwn={m.isOwn} createdAt={m.created_at} />
        ))}
      </div>
      <div className="p-4 border-t border-gray-200">
        <MessageInput onSend={() => {}} disabled />
      </div>
    </div>
  );
}
