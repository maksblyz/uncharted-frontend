"use client";

import { useState } from "react";
import { ChatThread } from "./chat-thread";
import { ChatComposer } from "./chat-composer";
import { ChatContainer } from "./chat-layout";
import { useChatGenerate } from "@/lib/hooks/use-chat-generate";
import { useDataStore } from "@/lib/store/data-store";
import { useChatStore } from "@/lib/store/chat-store";
import { neo } from "@/lib/neo";

export function ChatPage() {
  const [draft, setDraft] = useState("");
  const { generate, sendFollowUp, isStreaming } = useChatGenerate();
  const hasData = useDataStore((s) => s.isLoaded);
  const hasConversation = useChatStore((s) => s.messages.length > 0);

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="shrink-0 border-b-[3px] border-foreground bg-neo-yellow">
        <ChatContainer className="flex h-16 items-center gap-3">
          <div
            className={`flex size-9 items-center justify-center rounded-lg border-2 border-foreground bg-card text-sm shadow-neo-sm ${neo.heading}`}
          >
            U
          </div>
          <h1 className={`font-display text-lg ${neo.heading}`}>
            Uncharted
          </h1>
        </ChatContainer>
      </header>

      <ChatThread onSelectExample={setDraft} />

      <ChatComposer
        hasConversation={hasConversation}
        hasData={hasData}
        draft={draft}
        onDraftChange={setDraft}
        onGenerate={generate}
        onFollowUp={sendFollowUp}
        isStreaming={isStreaming}
      />
    </div>
  );
}
