import type { DatabaseMessage } from "./database";

export type Message = DatabaseMessage;

export interface Conversation {
  id: string;
  listingId: string | null;
  otherUser: { id: string; full_name: string; avatar_url: string | null };
  lastMessage: Message | null;
  unreadCount: number;
}

export interface CreateMessageInput {
  listing_id?: string;
  receiver_id: string;
  content: string;
}
