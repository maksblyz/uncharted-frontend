"use client";

import { useCallback, useRef, useState } from "react";
import { Paperclip, Send, X, Loader2 } from "lucide-react";
import { ChatContainer } from "./chat-layout";
import { neo } from "@/lib/neo";
import { cn } from "@/lib/utils";

interface Props {
  hasConversation: boolean;
  hasData: boolean;
  onGenerate: (file: File, prompt: string) => void;
  onFollowUp: (prompt: string) => void;
  isStreaming: boolean;
  draft: string;
  onDraftChange: (text: string) => void;
}

export function ChatComposer({
  hasConversation,
  hasData,
  onGenerate,
  onFollowUp,
  isStreaming,
  draft,
  onDraftChange,
}: Props) {
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSendFollowUp = hasConversation && hasData && !file;
  const canSend =
    draft.trim().length > 0 &&
    !isStreaming &&
    (!!file || canSendFollowUp);

  const handleSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      if (!canSend) return;

      const trimmed = draft.trim();
      if (file) {
        onGenerate(file, trimmed);
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      } else if (canSendFollowUp) {
        onFollowUp(trimmed);
      }

      onDraftChange("");
      if (textareaRef.current) textareaRef.current.style.height = "auto";
    },
    [canSend, canSendFollowUp, file, draft, onGenerate, onFollowUp, onDraftChange]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const adjustHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const placeholder = file
    ? "Describe the chart you want…"
    : hasConversation
      ? "Describe changes to your chart…"
      : "Attach a CSV, then describe your chart…";

  const hint = hasConversation
    ? "Enter to send · Shift+Enter for new line"
    : "Attach a CSV to get started · Enter to send";

  return (
    <div className="shrink-0 border-t-[3px] border-foreground bg-muted pb-4 pt-3">
      <ChatContainer>
        <form onSubmit={handleSubmit} className="space-y-2">
          {file && (
            <div className="flex justify-start">
              <span
                className={cn(
                  neo.fileChip,
                  "inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm"
                )}
              >
                <Paperclip className="size-3.5 shrink-0" strokeWidth={2.5} />
                <span className="max-w-[240px] truncate font-semibold">
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={clearFile}
                  className="flex size-5 shrink-0 items-center justify-center rounded border border-foreground bg-card hover:bg-neo-pink"
                  aria-label="Remove file"
                >
                  <X className="size-3.5" strokeWidth={2.5} />
                </button>
              </span>
            </div>
          )}

          <div
            className={cn(
              neo.composer,
              "grid grid-cols-[auto_1fr_auto] items-end gap-2 rounded-xl p-2"
            )}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setFile(f);
              }}
            />

            <button
              type="button"
              disabled={isStreaming}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                neo.iconBtn,
                "mb-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg disabled:opacity-50"
              )}
              aria-label="Attach CSV"
            >
              <Paperclip className="size-4" strokeWidth={2.5} />
            </button>

            <textarea
              ref={textareaRef}
              value={draft}
              onChange={(e) => {
                onDraftChange(e.target.value);
                adjustHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              disabled={isStreaming}
              rows={1}
              className="min-h-10 w-full resize-none bg-transparent px-1 py-2 text-sm font-medium leading-5 outline-none placeholder:text-muted-foreground disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={!canSend}
              className={cn(
                neo.sendBtn,
                "mb-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg"
              )}
              aria-label="Send"
            >
              {isStreaming ? (
                <Loader2 className="size-4 animate-spin" strokeWidth={2.5} />
              ) : (
                <Send className="size-4" strokeWidth={2.5} />
              )}
            </button>
          </div>

          <p className="text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {hint}
          </p>
        </form>
      </ChatContainer>
    </div>
  );
}
