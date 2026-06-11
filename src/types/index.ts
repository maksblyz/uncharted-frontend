export type ChartType = "bar" | "line" | "pie" | "scatter";

export type ColumnType = "string" | "number" | "date";

export type AggregateFunction = "sum" | "avg" | "count" | "min" | "max" | "none";

export interface FontSpec {
  family: string;
  size: number;
  weight: number;
  color: string;
}

export interface MarginSpec {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface AxisSpec {
  show: boolean;
  label: string;
  tickCount?: number;
  tickFormat?: string;
  font: FontSpec;
}

export interface GridSpec {
  show: boolean;
  color: string;
  strokeDash: number[];
  strokeWidth: number;
}

export interface BorderSpec {
  radius: number;
  color: string;
  width: number;
}

export interface LegendSpec {
  show: boolean;
  position: "top" | "bottom" | "left" | "right";
  font: FontSpec;
}

export interface EncodingChannel {
  column: string;
  type: ColumnType;
  aggregate?: AggregateFunction;
}

export interface ChartEncoding {
  x?: EncodingChannel;
  y?: EncodingChannel;
  color?: EncodingChannel;
  size?: EncodingChannel;
  slice?: EncodingChannel;
  value?: EncodingChannel;
}

export interface StyleSpec {
  palette: string[];
  background: string;
  font: FontSpec;
  grid: GridSpec;
  border: BorderSpec;
}

export interface DimensionSpec {
  width: number;
  height: number;
  margin: MarginSpec;
}

export interface TitleSpec {
  text: string;
  font: FontSpec;
  align: "left" | "center" | "right";
}

export interface ChartSpec {
  chartType: ChartType;
  title: TitleSpec;
  encoding: ChartEncoding;
  style: StyleSpec;
  axes: {
    x: AxisSpec;
    y: AxisSpec;
  };
  legend: LegendSpec;
  dimensions: DimensionSpec;
}

export interface ColumnProfile {
  name: string;
  type: ColumnType;
  min?: number | string;
  max?: number | string;
  mean?: number;
  distinctCount: number;
  sampleValues: unknown[];
  nullCount: number;
}

export interface DataProfile {
  rowCount: number;
  columns: ColumnProfile[];
}

export type DataRow = Record<string, unknown>;
