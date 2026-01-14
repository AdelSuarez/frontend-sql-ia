import { create } from "zustand";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ia";
}

interface IChat {
  messages: Message[];
  addMessage: (content: string, sender: "user" | "ia") => void;
  clearMessages: () => void;
  hasMessages: () => boolean;
}

export const useChatStore = create<IChat>((set, get) => ({
  messages: [],

  addMessage: (content: string, sender: "user" | "ia") => {
    const newMessage: Message = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      content: content,
      sender: sender,
    };

    set((state) => ({
      messages: [...state.messages, newMessage],
    }));
  },

  clearMessages: () => set({ messages: [] }),

  hasMessages: () => get().messages.length > 0,
}));
