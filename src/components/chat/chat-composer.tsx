"use client";

import { useCallback, useRef, useState } from "react";
import { Paperclip, Send, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatContainer } from "./chat-layout";
import { cn } from "@/lib/utils";

interface Props {
  onSend: (file: File, prompt: string) => void;
  isStreaming: boolean;
  draft: string;
  onDraftChange: (text: string) => void;
}

export function ChatComposer({
  onSend,
  isStreaming,
  draft,
  onDraftChange,
}: Props) {
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSend = !!file && draft.trim().length > 0 && !isStreaming;

  const handleSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      if (!canSend || !file) return;
      onSend(file, draft.trim());
      setFile(null);
      onDraftChange("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      if (textareaRef.current) textareaRef.current.style.height = "auto";
    },
    [canSend, file, draft, onSend, onDraftChange]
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

  return (
    <div className="shrink-0 border-t bg-background pb-4 pt-3">
      <ChatContainer>
        <form onSubmit={handleSubmit} className="space-y-2">
          {file && (
            <div className="flex justify-start">
              <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-sm">
                <Paperclip className="size-3.5 shrink-0 text-muted-foreground" />
                <span className="max-w-[240px] truncate font-medium">
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={clearFile}
                  className="flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Remove file"
                >
                  <X className="size-3.5" />
                </button>
              </span>
            </div>
          )}

          <div
            className={cn(
              "grid grid-cols-[auto_1fr_auto] items-end gap-1 rounded-2xl border border-border bg-background p-1.5 shadow-sm",
              "focus-within:ring-2 focus-within:ring-ring/40"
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

            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={isStreaming}
              onClick={() => fileInputRef.current?.click()}
              className="mb-0.5 size-9 shrink-0 rounded-xl"
              aria-label="Attach CSV"
            >
              <Paperclip className="size-4" />
            </Button>

            <textarea
              ref={textareaRef}
              value={draft}
              onChange={(e) => {
                onDraftChange(e.target.value);
                adjustHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder={
                file
                  ? "Describe the chart you want…"
                  : "Attach a CSV, then describe your chart…"
              }
              disabled={isStreaming}
              rows={1}
              className="min-h-9 w-full resize-none bg-transparent px-1 py-2 text-sm leading-5 outline-none placeholder:text-muted-foreground disabled:opacity-50"
            />

            <Button
              type="submit"
              size="icon"
              disabled={!canSend}
              className="mb-0.5 size-9 shrink-0 rounded-xl"
              aria-label="Send"
            >
              {isStreaming ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
            </Button>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            CSV required · Enter to send, Shift+Enter for new line
          </p>
        </form>
      </ChatContainer>
    </div>
  );
}
