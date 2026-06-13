import type { ChartType, ColumnType } from "@/types";

export function inferChartType(
  headers: string[],
  columnTypes: Record<string, ColumnType>
): ChartType {
  const dateCols = headers.filter((h) => columnTypes[h] === "date");
  const numericCols = headers.filter((h) => columnTypes[h] === "number");
  const categoricalCols = headers.filter((h) => columnTypes[h] === "string");

  if (dateCols.length > 0 && numericCols.length > 0) {
    return "line";
  }

  if (numericCols.length >= 2 && categoricalCols.length === 0) {
    return "scatter";
  }

  if (categoricalCols.length > 0 && numericCols.length > 0) {
    if (categoricalCols.length <= 5 && headers.length === 2) {
      return "pie";
    }
    return "bar";
  }

  return "bar";
}
