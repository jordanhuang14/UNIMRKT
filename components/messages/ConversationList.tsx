"use client";

import { ConversationItem } from "./ConversationItem";

export function ConversationList() {
  const conversations: Array<{
    id: string;
    otherUser: { id: string; full_name: string; avatar_url: string | null };
    lastMessage: string | null;
    unreadCount: number;
  }> = [];

  return (
    <div className="flex flex-col h-full">
      <h2 className="p-4 font-semibold border-b border-gray-200">Messages</h2>
      <div className="overflow-auto flex-1">
        {conversations.length === 0 ? (
          <p className="p-4 text-gray-500 text-sm">No conversations yet.</p>
        ) : (
          conversations.map((c) => (
            <ConversationItem
              key={c.id}
              id={c.id}
              otherUser={c.otherUser}
              lastMessage={c.lastMessage}
              unreadCount={c.unreadCount}
            />
          ))
        )}
      </div>
    </div>
  );
}
