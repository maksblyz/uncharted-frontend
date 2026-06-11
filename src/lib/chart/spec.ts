import type { FontSpec, MarginSpec, AxisSpec, GridSpec, StyleSpec, LegendSpec, TitleSpec, DimensionSpec } from "@/types";

export const DEFAULT_FONT: FontSpec = {
  family: "Inter, system-ui, sans-serif",
  size: 12,
  weight: 400,
  color: "#374151",
};

export const DEFAULT_TITLE_FONT: FontSpec = {
  family: "Inter, system-ui, sans-serif",
  size: 18,
  weight: 600,
  color: "#111827",
};

export const DEFAULT_MARGIN: MarginSpec = {
  top: 40,
  right: 30,
  bottom: 50,
  left: 60,
};

export const DEFAULT_PIE_MARGIN: MarginSpec = {
  top: 40,
  right: 40,
  bottom: 40,
  left: 40,
};

export const DEFAULT_PALETTE = [
  "#6366f1", "#f43f5e", "#10b981", "#f59e0b",
  "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6",
  "#f97316", "#06b6d4",
];

export const DEFAULT_GRID: GridSpec = {
  show: true,
  color: "#e5e7eb",
  strokeDash: [4, 4],
  strokeWidth: 1,
};

export const DEFAULT_STYLE: StyleSpec = {
  palette: DEFAULT_PALETTE,
  background: "#ffffff",
  font: DEFAULT_FONT,
  grid: DEFAULT_GRID,
  border: { radius: 8, color: "#e5e7eb", width: 1 },
};

export const DEFAULT_AXIS: AxisSpec = {
  show: true,
  label: "",
  font: { ...DEFAULT_FONT, size: 11 },
};

export const DEFAULT_LEGEND: LegendSpec = {
  show: true,
  position: "top",
  font: { ...DEFAULT_FONT, size: 11 },
};

export const DEFAULT_TITLE: TitleSpec = {
  text: "",
  font: DEFAULT_TITLE_FONT,
  align: "left",
};

export const DEFAULT_DIMENSIONS: DimensionSpec = {
  width: 800,
  height: 500,
  margin: DEFAULT_MARGIN,
};
