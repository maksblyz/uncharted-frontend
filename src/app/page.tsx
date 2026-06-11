"use client";

import { useEffect } from "react";
import { CsvUploader } from "@/components/csv-uploader";
import { ChartTypeSelector } from "@/components/chart-type-selector";
import { ChartRenderer } from "@/components/chart-renderer";
import { InspectorPanel } from "@/components/inspector/inspector-panel";
import { DataTable } from "@/components/data-table";
import { PromptBar } from "@/components/prompt-bar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSpecStore } from "@/lib/store/spec-store";
import { useDataStore } from "@/lib/store/data-store";
import { autoMapColumns } from "@/lib/data/auto-mapper";

function UndoRedoToolbar() {
  const { undo, redo, canUndo, canRedo } = useSpecStore();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undo, redo]);

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={undo}
        disabled={!canUndo}
        className="px-2 py-1 text-xs rounded hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed"
        title="Undo (Cmd+Z)"
      >
        Undo
      </button>
      <button
        onClick={redo}
        disabled={!canRedo}
        className="px-2 py-1 text-xs rounded hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed"
        title="Redo (Cmd+Shift+Z)"
      >
        Redo
      </button>
    </div>
  );
}

export default function Home() {
  const { isLoaded, headers, columnTypes } = useDataStore();
  const { spec, updateSpec } = useSpecStore();

  useEffect(() => {
    if (isLoaded && headers.length > 0) {
      const encoding = autoMapColumns(spec.chartType, headers, columnTypes);
      updateSpec({ encoding });
    }
    // Only run when data is first loaded
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded]);

  return (
    <div className="h-screen flex flex-col">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 h-12 border-b shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-semibold tracking-tight">Uncharted</h1>
          <Separator orientation="vertical" className="h-5" />
          <CsvUploader />
        </div>
        <UndoRedoToolbar />
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar */}
        <aside className="w-64 border-r shrink-0 p-4 space-y-4 overflow-y-auto">
          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Chart Type
            </h2>
            <ChartTypeSelector />
          </div>
          {isLoaded && (
            <>
              <Separator />
              <div className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Style with AI
                </h2>
                <PromptBar />
              </div>
            </>
          )}
        </aside>

        {/* Center: chart + data table */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <Tabs defaultValue="chart" className="flex-1 flex flex-col">
            <div className="px-4 pt-2">
              <TabsList className="h-8">
                <TabsTrigger value="chart" className="text-xs">
                  Chart
                </TabsTrigger>
                <TabsTrigger value="data" className="text-xs">
                  Data
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="chart" className="flex-1 p-4 overflow-auto">
              <div className="h-full rounded-lg border bg-white">
                <ChartRenderer />
              </div>
            </TabsContent>

            <TabsContent value="data" className="flex-1 p-4 overflow-auto">
              <DataTable />
            </TabsContent>
          </Tabs>
        </main>

        {/* Right sidebar: Inspector */}
        <aside className="w-72 border-l shrink-0 overflow-hidden">
          <div className="h-full">
            <div className="px-4 py-3 border-b">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Inspector
              </h2>
            </div>
            <InspectorPanel />
          </div>
        </aside>
      </div>
    </div>
  );
}
