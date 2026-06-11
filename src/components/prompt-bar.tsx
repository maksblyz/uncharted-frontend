"use client";

import { useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDesignStream } from "@/lib/hooks/use-design-stream";

export function PromptBar() {
  const [value, setValue] = useState("");
  const { sendPrompt, isStreaming, error, cancel } = useDesignStream();

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const prompt = value.trim();
      if (!prompt || isStreaming) return;
      setValue("");
      sendPrompt(prompt);
    },
    [value, isStreaming, sendPrompt]
  );

  return (
    <div className="space-y-1">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={
            isStreaming
              ? "Designing..."
              : "Describe the style you want..."
          }
          disabled={isStreaming}
          className="h-9 text-sm flex-1"
        />
        {isStreaming ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={cancel}
            className="h-9 text-xs shrink-0"
          >
            Cancel
          </Button>
        ) : (
          <Button
            type="submit"
            size="sm"
            disabled={!value.trim()}
            className="h-9 text-xs shrink-0"
          >
            Apply
          </Button>
        )}
      </form>
      {error && (
        <p className="text-xs text-destructive px-1">{error}</p>
      )}
    </div>
  );
}
