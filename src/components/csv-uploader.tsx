"use client";

import { useCallback, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { parseCsv } from "@/lib/data/parse-csv";
import { buildDataProfile } from "@/lib/data/profiler";
import { useDataStore } from "@/lib/store/data-store";

export function CsvUploader() {
  const { isLoaded, fileName, setData, reset } = useDataStore();
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.name.endsWith(".csv")) {
        setError("Please upload a .csv file");
        return;
      }
      setError(null);
      try {
        const { headers, rows, columnTypes } = await parseCsv(file);
        const profile = buildDataProfile(rows, headers, columnTypes);
        setData({ headers, rows, columnTypes, profile, fileName: file.name });
      } catch {
        setError("Failed to parse CSV. Check the file format.");
      }
    },
    [setData]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  if (isLoaded) {
    return (
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="max-w-[180px] truncate">
          {fileName}
        </Badge>
        <button
          onClick={reset}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Replace
        </button>
      </div>
    );
  }

  return (
    <Card
      className={`border-2 border-dashed transition-colors cursor-pointer ${
        isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-muted-foreground/50"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
    >
      <CardContent className="flex flex-col items-center justify-center py-8 gap-2">
        <div className="text-4xl opacity-40">📄</div>
        <p className="text-sm text-muted-foreground">
          Drag & drop a CSV file, or{" "}
          <label className="text-primary underline cursor-pointer">
            browse
            <input
              type="file"
              accept=".csv"
              className="hidden"
              onChange={onFileInput}
            />
          </label>
        </p>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
