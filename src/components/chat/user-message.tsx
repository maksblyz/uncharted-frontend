"use client";

import { FileSpreadsheet } from "lucide-react";
import type { UserMessage } from "@/lib/store/chat-store";
import { neo } from "@/lib/neo";
import { cn } from "@/lib/utils";

interface Props {
  message: UserMessage;
}

export function UserMessageBubble({ message }: Props) {
  return (
    <div className="flex flex-col items-end gap-2">
      {message.fileName && (
        <div
          className={cn(
            neo.fileChip,
            "inline-flex max-w-full items-center gap-2 rounded-lg px-3 py-1.5 text-sm"
          )}
        >
          <FileSpreadsheet className="size-4 shrink-0" strokeWidth={2.5} />
          <span className="truncate font-semibold">{message.fileName}</span>
          {message.rowCount != null && message.columnCount != null && (
            <span className="shrink-0 text-xs font-bold">
              {message.rowCount} rows · {message.columnCount} cols
            </span>
          )}
        </div>
      )}
      <p
        className={cn(
          neo.userBubble,
          "max-w-[85%] rounded-xl rounded-br-none px-4 py-2.5 text-sm leading-relaxed"
        )}
      >
        {message.text}
      </p>
    </div>
  );
}
