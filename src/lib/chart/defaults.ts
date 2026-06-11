import type { ChartSpec, ChartType } from "@/types";
import {
  DEFAULT_STYLE,
  DEFAULT_AXIS,
  DEFAULT_LEGEND,
  DEFAULT_TITLE,
  DEFAULT_DIMENSIONS,
  DEFAULT_PIE_MARGIN,
} from "./spec";

const BASE_SPEC: Omit<ChartSpec, "chartType"> = {
  title: { ...DEFAULT_TITLE },
  encoding: {},
  style: { ...DEFAULT_STYLE },
  axes: {
    x: { ...DEFAULT_AXIS },
    y: { ...DEFAULT_AXIS },
  },
  legend: { ...DEFAULT_LEGEND },
  dimensions: { ...DEFAULT_DIMENSIONS },
};

export function getDefaultSpec(chartType: ChartType): ChartSpec {
  switch (chartType) {
    case "bar":
      return {
        ...structuredClone(BASE_SPEC),
        chartType: "bar",
        legend: { ...DEFAULT_LEGEND, show: false },
      };
    case "line":
      return {
        ...structuredClone(BASE_SPEC),
        chartType: "line",
      };
    case "pie":
      return {
        ...structuredClone(BASE_SPEC),
        chartType: "pie",
        axes: {
          x: { ...DEFAULT_AXIS, show: false },
          y: { ...DEFAULT_AXIS, show: false },
        },
        style: {
          ...DEFAULT_STYLE,
          grid: { ...DEFAULT_STYLE.grid, show: false },
        },
        dimensions: {
          ...DEFAULT_DIMENSIONS,
          margin: { ...DEFAULT_PIE_MARGIN },
        },
      };
    case "scatter":
      return {
        ...structuredClone(BASE_SPEC),
        chartType: "scatter",
      };
  }
}
