import * as d3 from "d3";
import type { ChartSpec, DataRow, EncodingChannel } from "@/types";

export function buildXScale(
  spec: ChartSpec,
  data: DataRow[],
  width: number
): d3.ScaleBand<string> | d3.ScaleLinear<number, number> | d3.ScaleTime<number, number> {
  const channel = spec.encoding.x;
  if (!channel) {
    return d3.scaleBand<string>().domain([]).range([0, width]).padding(0.2);
  }

  if (channel.type === "number" && spec.chartType !== "bar") {
    const values = data.map((d) => Number(d[channel.column])).filter((v) => !isNaN(v));
    const extent = d3.extent(values) as [number, number];
    return d3.scaleLinear().domain(extent).nice().range([0, width]);
  }

  if (channel.type === "date") {
    const values = data.map((d) => new Date(d[channel.column] as string)).filter((d) => !isNaN(d.getTime()));
    const extent = d3.extent(values) as [Date, Date];
    return d3.scaleTime().domain(extent).nice().range([0, width]);
  }

  const categories = [...new Set(data.map((d) => String(d[channel.column])))];
  return d3.scaleBand<string>().domain(categories).range([0, width]).padding(0.2);
}

export function buildYScale(
  spec: ChartSpec,
  data: DataRow[],
  height: number
): d3.ScaleLinear<number, number> {
  const channel = spec.encoding.y;
  if (!channel) {
    return d3.scaleLinear().domain([0, 1]).range([height, 0]);
  }

  const values = data.map((d) => Number(d[channel.column])).filter((v) => !isNaN(v));
  const max = d3.max(values) ?? 1;
  const min = Math.min(0, d3.min(values) ?? 0);
  return d3.scaleLinear().domain([min, max]).nice().range([height, 0]);
}

export function buildColorScale(
  spec: ChartSpec,
  data: DataRow[]
): d3.ScaleOrdinal<string, string> {
  const channel = spec.encoding.color;
  const palette = spec.style.palette;

  if (!channel) {
    return d3.scaleOrdinal<string, string>().domain([""]).range(palette);
  }

  const categories = [...new Set(data.map((d) => String(d[channel.column])))];
  return d3.scaleOrdinal<string, string>().domain(categories).range(palette);
}

export function getXValue(row: DataRow, channel: EncodingChannel | undefined): string | number | Date {
  if (!channel) return "";
  const raw = row[channel.column];
  if (channel.type === "number") return Number(raw);
  if (channel.type === "date") return new Date(raw as string);
  return String(raw ?? "");
}

export function getYValue(row: DataRow, channel: EncodingChannel | undefined): number {
  if (!channel) return 0;
  return Number(row[channel.column]) || 0;
}
