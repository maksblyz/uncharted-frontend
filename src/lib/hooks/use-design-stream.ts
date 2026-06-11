import { useCallback, useRef, useState } from "react";
import { useSpecStore } from "@/lib/store/spec-store";
import { useDataStore } from "@/lib/store/data-store";

interface MessageEntry {
  role: "user" | "assistant";
  content: string;
}

export function useDesignStream() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messageHistory = useRef<MessageEntry[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  const sendPrompt = useCallback(async (prompt: string) => {
    const { spec } = useSpecStore.getState();
    const { profile, columnTypes, headers } = useDataStore.getState();
    const updateSpec = useSpecStore.getState().updateSpec;

    setIsStreaming(true);
    setError(null);

    messageHistory.current.push({ role: "user", content: prompt });

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          chart_type: spec.chartType,
          data_profile: profile ?? { rowCount: 0, columns: [] },
          current_spec: spec,
          message_history: messageHistory.current,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data: ")) continue;

          const payload = trimmed.slice(6);
          if (payload === "[DONE]") continue;

          try {
            const patch = JSON.parse(payload);

            if (patch.error) {
              setError(patch.error);
              continue;
            }

            updateSpec(patch);

            messageHistory.current.push({
              role: "assistant",
              content: JSON.stringify(patch),
            });
          } catch {
            // Skip malformed JSON lines
          }
        }
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        // User cancelled
      } else {
        setError(err instanceof Error ? err.message : "Unknown error");
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }, []);

  const cancel = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const clearHistory = useCallback(() => {
    messageHistory.current = [];
  }, []);

  return { sendPrompt, isStreaming, error, cancel, clearHistory };
}
