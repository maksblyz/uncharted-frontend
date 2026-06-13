"use client";

import { useRef, useEffect, useState } from "react";
import { BarChart3 } from "lucide-react";
import { useSpecStore } from "@/lib/store/spec-store";
import { useDataStore } from "@/lib/store/data-store";
import { BarChart } from "@/components/charts/bar-chart";
import { LineChart } from "@/components/charts/line-chart";
import { PieChart } from "@/components/charts/pie-chart";
import { ScatterChart } from "@/components/charts/scatter-chart";
import type { ChartSpec } from "@/types";

function ChartPlaceholder({ message }: { message: string }) {
  return (
    <div className="flex h-full items-center justify-center text-foreground">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="rounded-lg border-2 border-foreground bg-neo-blue p-3 shadow-neo-sm">
          <BarChart3 className="size-8" strokeWidth={2.5} />
        </div>
        <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">
          {message}
        </p>
      </div>
    </div>
  );
}

interface Props {
  spec?: ChartSpec;
}

export function ChartRenderer({ spec: specOverride }: Props = {}) {
  const storeSpec = useSpecStore((s) => s.spec);
  const spec = specOverride ?? storeSpec;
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
    return <ChartPlaceholder message="Preparing chart…" />;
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
    return <ChartPlaceholder message="Building chart…" />;
  }

  const ChartComponent = {
    bar: BarChart,
    line: LineChart,
    pie: PieChart,
    scatter: ScatterChart,
  }[spec.chartType];

  return (
    <div ref={containerRef} className="h-full min-h-[300px] w-full">
      <ChartComponent
        spec={spec}
        data={rows}
        width={size.width}
        height={size.height}
      />
    </div>
  );
}
