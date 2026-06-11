"use client";

import { useSpecStore } from "@/lib/store/spec-store";
import { useDataStore } from "@/lib/store/data-store";
import { autoMapColumns } from "@/lib/data/auto-mapper";
import type { ChartType } from "@/types";
import { cn } from "@/lib/utils";

const CHART_TYPES: { value: ChartType; label: string; icon: string }[] = [
  { value: "bar", label: "Bar", icon: "▊" },
  { value: "line", label: "Line", icon: "📈" },
  { value: "pie", label: "Pie", icon: "◕" },
  { value: "scatter", label: "Scatter", icon: "⬡" },
];

export function ChartTypeSelector() {
  const { spec, setChartType, updateSpec } = useSpecStore();
  const { headers, columnTypes, isLoaded } = useDataStore();

  const handleSelect = (chartType: ChartType) => {
    setChartType(chartType);
    if (isLoaded) {
      const encoding = autoMapColumns(chartType, headers, columnTypes);
      updateSpec({ encoding });
    }
  };

  return (
    <div className="flex flex-wrap gap-1">
      {CHART_TYPES.map(({ value, label, icon }) => (
        <button
          key={value}
          onClick={() => handleSelect(value)}
          className={cn(
            "flex flex-col items-center gap-1 px-4 py-2 rounded-md text-sm transition-colors",
            "hover:bg-accent",
            spec.chartType === value && "bg-primary/10 font-medium"
          )}
        >
          <span className="text-lg">{icon}</span>
          <span className="text-xs">{label}</span>
        </button>
      ))}
    </div>
  );
}
