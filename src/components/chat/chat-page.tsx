"use client";

import { useState } from "react";
import { ChatThread } from "./chat-thread";
import { ChatComposer } from "./chat-composer";
import { ChatContainer } from "./chat-layout";
import { useChatGenerate } from "@/lib/hooks/use-chat-generate";

export function ChatPage() {
  const [draft, setDraft] = useState("");
  const { generate, isStreaming } = useChatGenerate();

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="shrink-0 border-b">
        <ChatContainer className="flex h-14 items-center">
          <h1 className="text-sm font-semibold tracking-tight">Uncharted</h1>
        </ChatContainer>
      </header>

      <ChatThread onSelectExample={setDraft} />

      <ChatComposer
        draft={draft}
        onDraftChange={setDraft}
        onSend={generate}
        isStreaming={isStreaming}
      />
    </div>
  );
}
