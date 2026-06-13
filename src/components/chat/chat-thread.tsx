"use client";

import { useEffect, useRef } from "react";
import { useChatStore } from "@/lib/store/chat-store";
import { UserMessageBubble } from "./user-message";
import { AssistantMessageBubble } from "./assistant-message";
import { ChatContainer } from "./chat-layout";

const EXAMPLE_PROMPTS = [
  "Bar chart of revenue by region",
  "Line chart showing monthly trends",
  "Compare categories with a clean minimal style",
  "Scatter plot of price vs quantity",
];

interface Props {
  onSelectExample: (text: string) => void;
}

export function ChatThread({ onSelectExample }: Props) {
  const messages = useChatStore((s) => s.messages);
  const bottomRef = useRef<HTMLDivElement>(null);

  const lastAssistantId = [...messages]
    .reverse()
    .find((m) => m.role === "assistant")?.id;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto py-12">
        <ChatContainer className="flex flex-col items-center text-center">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Describe any chart
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Attach a CSV and tell us what you want to see. We&apos;ll build it
            for you.
          </p>
          <div className="mt-8 flex w-full max-w-lg flex-wrap justify-center gap-2">
            {EXAMPLE_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onSelectExample(prompt)}
                className="rounded-full border border-border bg-background px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {prompt}
              </button>
            ))}
          </div>
        </ChatContainer>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto py-6">
      <ChatContainer className="space-y-8">
        {messages.map((message) =>
          message.role === "user" ? (
            <UserMessageBubble key={message.id} message={message} />
          ) : (
            <AssistantMessageBubble
              key={message.id}
              message={message}
              isLatest={message.id === lastAssistantId}
            />
          )
        )}
        <div ref={bottomRef} aria-hidden />
      </ChatContainer>
    </div>
  );
}
