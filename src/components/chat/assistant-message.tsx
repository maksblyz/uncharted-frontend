"use client";

import { ChartRenderer } from "@/components/chart-renderer";
import type { AssistantMessage } from "@/lib/store/chat-store";
import { neo } from "@/lib/neo";
import { cn } from "@/lib/utils";

interface Props {
  message: AssistantMessage;
  isLatest: boolean;
}

export function AssistantMessageBubble({ message, isLatest }: Props) {
  if (message.status === "error") {
    return (
      <div
        className={cn(
          neo.errorBox,
          "rounded-xl px-4 py-3 text-sm leading-relaxed"
        )}
      >
        {message.error ?? "Something went wrong generating your chart."}
      </div>
    );
  }

  const isStreaming = message.status === "streaming";
  const showLive = isLatest && isStreaming;

  return (
    <div className="space-y-2">
      <div
        className={cn(
          neo.box,
          "relative overflow-hidden rounded-xl bg-card"
        )}
      >
        <div className="relative h-[400px] bg-white">
          {showLive ? (
            <ChartRenderer />
          ) : message.specSnapshot ? (
            <ChartRenderer spec={message.specSnapshot} />
          ) : (
            <div className="flex h-full items-center justify-center text-sm font-bold uppercase tracking-wide text-muted-foreground">
              Building chart…
            </div>
          )}
          {isStreaming && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 overflow-hidden border-b-2 border-foreground bg-neo-pink">
              <div className="h-full w-1/3 animate-[shimmer_1.5s_ease-in-out_infinite] bg-neo-yellow" />
            </div>
          )}
        </div>
      </div>
      {isStreaming && (
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          Generating chart…
        </p>
      )}
    </div>
  );
}
