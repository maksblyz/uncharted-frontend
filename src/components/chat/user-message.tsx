"use client";

import { FileSpreadsheet } from "lucide-react";
import type { UserMessage } from "@/lib/store/chat-store";

interface Props {
  message: UserMessage;
}

export function UserMessageBubble({ message }: Props) {
  return (
    <div className="flex flex-col items-end gap-2">
      <div className="inline-flex max-w-full items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-sm">
        <FileSpreadsheet className="size-4 shrink-0 text-muted-foreground" />
        <span className="truncate font-medium">{message.fileName}</span>
        {message.rowCount != null && message.columnCount != null && (
          <span className="shrink-0 text-xs text-muted-foreground">
            {message.rowCount} rows · {message.columnCount} cols
          </span>
        )}
      </div>
      <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground">
        {message.text}
      </p>
    </div>
  );
}
