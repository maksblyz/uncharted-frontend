import { useCallback } from "react";
import { parseCsv } from "@/lib/data/parse-csv";
import { buildDataProfile } from "@/lib/data/profiler";
import { autoMapColumns } from "@/lib/data/auto-mapper";
import { inferChartType } from "@/lib/data/infer-chart-type";
import { getDefaultSpec } from "@/lib/chart/defaults";
import { useDataStore } from "@/lib/store/data-store";
import { useSpecStore } from "@/lib/store/spec-store";
import { useChatStore } from "@/lib/store/chat-store";
import { useDesignStream } from "@/lib/hooks/use-design-stream";

export function useChatGenerate() {
  const { sendPrompt, isStreaming, cancel, clearHistory } = useDesignStream();
  const setData = useDataStore((s) => s.setData);
  const addUserMessage = useChatStore((s) => s.addUserMessage);
  const addAssistantMessage = useChatStore((s) => s.addAssistantMessage);
  const updateAssistantMessage = useChatStore((s) => s.updateAssistantMessage);
  const setStreaming = useChatStore((s) => s.setStreaming);
  const resetChat = useChatStore((s) => s.reset);

  const streamToAssistant = useCallback(
    async (assistantId: string, prompt: string, resetHistory: boolean) => {
      if (resetHistory) {
        clearHistory();
      }

      setStreaming(true);

      let hadError = false;

      await sendPrompt(prompt, {
        resetHistory,
        onComplete: () => {
          if (!hadError) {
            const spec = useSpecStore.getState().spec;
            updateAssistantMessage(assistantId, {
              status: "done",
              specSnapshot: structuredClone(spec),
            });
          }
          setStreaming(false);
        },
        onError: (error) => {
          hadError = true;
          updateAssistantMessage(assistantId, { status: "error", error });
          setStreaming(false);
        },
      });
    },
    [
      sendPrompt,
      clearHistory,
      updateAssistantMessage,
      setStreaming,
    ]
  );

  const generate = useCallback(
    async (file: File, prompt: string) => {
      const trimmed = prompt.trim();
      if (!trimmed || !file.name.endsWith(".csv")) return;

      if (useChatStore.getState().messages.length > 0) {
        resetChat();
      }

      let headers: string[];
      let rows: Awaited<ReturnType<typeof parseCsv>>["rows"];
      let columnTypes: Awaited<ReturnType<typeof parseCsv>>["columnTypes"];

      try {
        const parsed = await parseCsv(file);
        headers = parsed.headers;
        rows = parsed.rows;
        columnTypes = parsed.columnTypes;
      } catch {
        const assistantId = addAssistantMessage();
        updateAssistantMessage(assistantId, {
          status: "error",
          error: "Failed to parse CSV. Check the file format.",
        });
        return;
      }

      const profile = buildDataProfile(rows, headers, columnTypes);
      setData({ headers, rows, columnTypes, profile, fileName: file.name });

      const chartType = inferChartType(headers, columnTypes);
      const spec = getDefaultSpec(chartType);
      spec.encoding = autoMapColumns(chartType, headers, columnTypes);
      useSpecStore.setState({
        spec: structuredClone(spec),
        history: [],
        future: [],
        canUndo: false,
        canRedo: false,
      });

      addUserMessage({
        text: trimmed,
        fileName: file.name,
        rowCount: rows.length,
        columnCount: headers.length,
      });

      const assistantId = addAssistantMessage();
      await streamToAssistant(assistantId, trimmed, true);
    },
    [
      resetChat,
      setData,
      addUserMessage,
      addAssistantMessage,
      updateAssistantMessage,
      streamToAssistant,
    ]
  );

  const sendFollowUp = useCallback(
    async (prompt: string) => {
      const trimmed = prompt.trim();
      if (!trimmed) return;

      const { isLoaded } = useDataStore.getState();
      if (!isLoaded || useChatStore.getState().messages.length === 0) return;

      addUserMessage({ text: trimmed });

      const assistantId = addAssistantMessage();
      await streamToAssistant(assistantId, trimmed, false);
    },
    [addUserMessage, addAssistantMessage, streamToAssistant]
  );

  return { generate, sendFollowUp, isStreaming, cancel };
}
