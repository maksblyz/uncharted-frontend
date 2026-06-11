import Papa from "papaparse";
import type { ColumnType, DataRow } from "@/types";

export interface ParseResult {
  headers: string[];
  rows: DataRow[];
  columnTypes: Record<string, ColumnType>;
}

function inferColumnType(values: unknown[]): ColumnType {
  let numericCount = 0;
  let dateCount = 0;
  let total = 0;

  for (const val of values) {
    if (val == null || val === "") continue;
    total++;
    if (typeof val === "number" || (typeof val === "string" && !isNaN(Number(val)) && val.trim() !== "")) {
      numericCount++;
    } else if (typeof val === "string" && !isNaN(Date.parse(val)) && val.length > 4) {
      dateCount++;
    }
  }

  if (total === 0) return "string";
  if (numericCount / total > 0.8) return "number";
  if (dateCount / total > 0.8) return "date";
  return "string";
}

export function parseCsv(file: File): Promise<ParseResult> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete(results) {
        const headers = results.meta.fields ?? [];
        const rows = results.data as DataRow[];

        const columnTypes: Record<string, ColumnType> = {};
        for (const header of headers) {
          const sample = rows.slice(0, 100).map((r) => r[header]);
          columnTypes[header] = inferColumnType(sample);
        }

        resolve({ headers, rows, columnTypes });
      },
      error(err) {
        reject(err);
      },
    });
  });
}
