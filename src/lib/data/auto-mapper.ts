import type { ChartEncoding, ChartType, ColumnType } from "@/types";

export function autoMapColumns(
  chartType: ChartType,
  headers: string[],
  columnTypes: Record<string, ColumnType>
): ChartEncoding {
  const numericCols = headers.filter((h) => columnTypes[h] === "number");
  const categoricalCols = headers.filter((h) => columnTypes[h] === "string");
  const dateCols = headers.filter((h) => columnTypes[h] === "date");

  const xCandidates = [...categoricalCols, ...dateCols, ...numericCols];
  const yCandidates = numericCols;

  switch (chartType) {
    case "bar":
    case "line": {
      const xCol = chartType === "line" && dateCols.length > 0
        ? dateCols[0]
        : xCandidates[0];
      const yCol = yCandidates.find((c) => c !== xCol) ?? yCandidates[0];
      return {
        x: xCol ? { column: xCol, type: columnTypes[xCol] } : undefined,
        y: yCol ? { column: yCol, type: "number" } : undefined,
      };
    }
    case "pie": {
      const sliceCol = categoricalCols[0] ?? xCandidates[0];
      const valueCol = numericCols.find((c) => c !== sliceCol) ?? numericCols[0];
      return {
        slice: sliceCol ? { column: sliceCol, type: columnTypes[sliceCol] } : undefined,
        value: valueCol ? { column: valueCol, type: "number" } : undefined,
      };
    }
    case "scatter": {
      const xCol = numericCols[0];
      const yCol = numericCols[1] ?? numericCols[0];
      return {
        x: xCol ? { column: xCol, type: "number" } : undefined,
        y: yCol ? { column: yCol, type: "number" } : undefined,
      };
    }
  }
}
