"use client";

import { useEffect, useRef } from "react";
import { useChatStore } from "@/lib/store/chat-store";
import { UserMessageBubble } from "./user-message";
import { AssistantMessageBubble } from "./assistant-message";
import { ChatContainer } from "./chat-layout";
import { neo } from "@/lib/neo";
import { cn } from "@/lib/utils";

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
          <div className={cn(neo.box, "mb-6 rounded-xl px-6 py-4")}>
            <h2
              className={cn(neo.heading, "font-display text-2xl")}
            >
              Describe any chart
            </h2>
          </div>
          <p className="max-w-sm text-sm font-medium leading-relaxed text-muted-foreground">
            Attach a CSV and tell us what you want to see. We&apos;ll build it
            for you.
          </p>
          <div className="mt-8 flex w-full max-w-lg flex-wrap justify-center gap-3">
            {EXAMPLE_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onSelectExample(prompt)}
                className={cn(neo.chip, "rounded-lg px-3.5 py-2 text-sm")}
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
