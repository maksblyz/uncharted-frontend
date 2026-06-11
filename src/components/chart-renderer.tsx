"use client";

import { useRef, useEffect, useState } from "react";
import { useSpecStore } from "@/lib/store/spec-store";
import { useDataStore } from "@/lib/store/data-store";
import { BarChart } from "@/components/charts/bar-chart";
import { LineChart } from "@/components/charts/line-chart";
import { PieChart } from "@/components/charts/pie-chart";
import { ScatterChart } from "@/components/charts/scatter-chart";

export function ChartRenderer() {
  const spec = useSpecStore((s) => s.spec);
  const { rows, isLoaded } = useDataStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 800, height: 500 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        const { width, height } = entry.contentRect;
        setSize({
          width: Math.max(400, Math.floor(width)),
          height: Math.max(300, Math.floor(height)),
        });
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <div className="text-center space-y-2">
          <div className="text-5xl opacity-30">📊</div>
          <p className="text-sm">Upload a CSV to get started</p>
        </div>
      </div>
    );
  }

  const hasRequiredEncoding = (() => {
    switch (spec.chartType) {
      case "bar":
      case "line":
        return !!spec.encoding.x && !!spec.encoding.y;
      case "pie":
        return !!spec.encoding.slice && !!spec.encoding.value;
      case "scatter":
        return !!spec.encoding.x && !!spec.encoding.y;
    }
  })();

  if (!hasRequiredEncoding) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <p className="text-sm">Select column mappings to render the chart</p>
      </div>
    );
  }

  const ChartComponent = {
    bar: BarChart,
    line: LineChart,
    pie: PieChart,
    scatter: ScatterChart,
  }[spec.chartType];

  return (
    <div ref={containerRef} className="w-full h-full min-h-[300px]">
      <ChartComponent
        spec={spec}
        data={rows}
        width={size.width}
        height={size.height}
      />
    </div>
  );
}
