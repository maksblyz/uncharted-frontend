"use client";

import { useRef, useEffect, useState } from "react";
import { BarChart3 } from "lucide-react";
import { useSpecStore } from "@/lib/store/spec-store";
import { useDataStore } from "@/lib/store/data-store";
import { BarChart } from "@/components/charts/bar-chart";
import { LineChart } from "@/components/charts/line-chart";
import { PieChart } from "@/components/charts/pie-chart";
import { ScatterChart } from "@/components/charts/scatter-chart";

function ChartPlaceholder({ message }: { message: string }) {
  return (
    <div className="flex h-full items-center justify-center text-muted-foreground">
      <div className="flex flex-col items-center gap-2 text-center">
        <BarChart3 className="size-8 opacity-30" strokeWidth={1.5} />
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
}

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
      <ChartPlaceholder message="Preparing chart…" />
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
      <ChartPlaceholder message="Building chart…" />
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
