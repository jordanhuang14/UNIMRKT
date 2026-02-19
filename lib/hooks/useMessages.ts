"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Message } from "@/types/message";

export function useMessages(conversationKey?: { listingId: string | null; otherUserId: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const fetchMessages = useCallback(async () => {
    if (!conversationKey) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .or(`and(listing_id.eq.${conversationKey.listingId},sender_id.eq.${conversationKey.otherUserId},receiver_id.eq.${conversationKey.otherUserId})`)
        .order("created_at", { ascending: true });
      if (error) throw error;
      setMessages((data as Message[]) ?? []);
    } finally {
      setLoading(false);
    }
  }, [supabase, conversationKey?.listingId, conversationKey?.otherUserId]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  return { messages, loading, refetch: fetchMessages };
}
