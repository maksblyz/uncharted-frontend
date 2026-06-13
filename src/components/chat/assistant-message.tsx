"use client";

import { ChartRenderer } from "@/components/chart-renderer";
import type { AssistantMessage } from "@/lib/store/chat-store";

interface Props {
  message: AssistantMessage;
  isLatest: boolean;
}

export function AssistantMessageBubble({ message, isLatest }: Props) {
  if (message.status === "error") {
    return (
      <div className="rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm leading-relaxed text-destructive">
        {message.error ?? "Something went wrong generating your chart."}
      </div>
    );
  }

  const isStreaming = message.status === "streaming";

  return (
    <div className="space-y-2">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="relative h-[400px]">
          {isLatest ? (
            <ChartRenderer />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Chart preview
            </div>
          )}
          {isStreaming && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 overflow-hidden bg-primary/10">
              <div className="h-full w-1/3 animate-[shimmer_1.5s_ease-in-out_infinite] bg-primary" />
            </div>
          )}
        </div>
      </div>
      {isStreaming && (
        <p className="text-xs text-muted-foreground">Generating chart…</p>
      )}
    </div>
  );
}
