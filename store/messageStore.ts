import { create } from "zustand";

interface MessageState {
  activeConversationId: string | null;
  unreadCount: number;
  setActiveConversation: (id: string | null) => void;
  setUnreadCount: (n: number) => void;
}

export const useMessageStore = create<MessageState>((set) => ({
  activeConversationId: null,
  unreadCount: 0,
  setActiveConversation: (activeConversationId) => set({ activeConversationId }),
  setUnreadCount: (unreadCount) => set({ unreadCount }),
}));
