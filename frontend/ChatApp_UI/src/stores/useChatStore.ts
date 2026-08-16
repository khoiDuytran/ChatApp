import { chatService } from "@/services/chatService";
import type { ChatState } from "@/types/store";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      conversations: [],
      messages: {},
      activeConversationId: null,
      convoLoading: false,
      messageLoading: false,
      loading: false,

      setActiveConversation: (id) => set({ activeConversationId: id }),
      reset: () => {
        set({
          conversations: [],
          messages: {},
          activeConversationId: null,
          convoLoading: false,
          messageLoading: false,
        });
      },
      fetchConversations: async () => {
        try {
          set({ loading: true });
          const { conversations } = await chatService.fetchConversations();

          set({ conversations, loading: false });
        } catch (error) {
          console.error("Error in fetchConversations", error);
          set({ loading: false });
        }
      },
      fetchMessages: async () => {
        try {
        } catch (error) {}
      },
      sendDirectMessage: async () => {
        try {
        } catch (error) {}
      },
      sendGroupMessage: async () => {
        try {
        } catch (error) {}
      },
      addMessage: async () => {
        try {
        } catch (error) {}
      },
      updateConversation: () => {},
      markAsSeen: async () => {
        try {
        } catch (error) {}
      },
      addConvo: () => {},
      createConversation: async () => {
        try {
        } catch (error) {}
      },
    }),
    {
      name: "chat-storage",
      partialize: (state) => ({ conversations: state.conversations }),
    },
  ),
);
