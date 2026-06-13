import { create } from "zustand";
import type { ChartSpec } from "@/types";

export interface UserMessage {
  id: string;
  role: "user";
  text: string;
  fileName?: string;
  rowCount?: number;
  columnCount?: number;
}

export interface AssistantMessage {
  id: string;
  role: "assistant";
  status: "streaming" | "done" | "error";
  error?: string;
  specSnapshot?: ChartSpec;
}

export type ChatMessage = UserMessage | AssistantMessage;

interface ChatState {
  messages: ChatMessage[];
  isStreaming: boolean;

  addUserMessage: (msg: Omit<UserMessage, "id" | "role">) => string;
  addAssistantMessage: () => string;
  updateAssistantMessage: (
    id: string,
    patch: Partial<Pick<AssistantMessage, "status" | "error" | "specSnapshot">>
  ) => void;
  setStreaming: (streaming: boolean) => void;
  reset: () => void;
}

let idCounter = 0;
function nextId() {
  return `msg-${++idCounter}-${Date.now()}`;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isStreaming: false,

  addUserMessage: (msg) => {
    const id = nextId();
    set((state) => ({
      messages: [...state.messages, { id, role: "user", ...msg }],
    }));
    return id;
  },

  addAssistantMessage: () => {
    const id = nextId();
    set((state) => ({
      messages: [
        ...state.messages,
        { id, role: "assistant", status: "streaming" },
      ],
    }));
    return id;
  },

  updateAssistantMessage: (id, patch) => {
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id && m.role === "assistant" ? { ...m, ...patch } : m
      ),
    }));
  },

  setStreaming: (streaming) => set({ isStreaming: streaming }),

  reset: () => set({ messages: [], isStreaming: false }),
}));
