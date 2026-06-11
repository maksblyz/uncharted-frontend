"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import type { ChartSpec, DataRow } from "@/types";
import { buildXScale, buildYScale } from "@/lib/chart/scales";
import { renderXAxis, renderYAxis } from "@/lib/chart/axes";

interface Props {
  spec: ChartSpec;
  data: DataRow[];
  width: number;
  height: number;
}

export function BarChart({ spec, data, width, height }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const { margin } = spec.dimensions;
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const xScale = buildXScale(spec, data, innerW);
    const yScale = buildYScale(spec, data, innerH);

    renderYAxis(g, yScale, innerW, spec.axes.y, spec.style.grid);
    renderXAxis(g, xScale, innerH, spec.axes.x, spec.style.grid);

    const xChannel = spec.encoding.x;
    const yChannel = spec.encoding.y;
    if (!xChannel || !yChannel) return;

    if ("bandwidth" in xScale) {
      const bandScale = xScale as d3.ScaleBand<string>;
      g.selectAll(".bar")
        .data(data)
        .join("rect")
        .attr("class", "bar")
        .attr("x", (d) => bandScale(String(d[xChannel.column])) ?? 0)
        .attr("y", (d) => yScale(Number(d[yChannel.column]) || 0))
        .attr("width", bandScale.bandwidth())
        .attr("height", (d) => innerH - yScale(Number(d[yChannel.column]) || 0))
        .attr("fill", (_d, i) => spec.style.palette[i % spec.style.palette.length])
        .attr("rx", 2);
    }

    if (spec.title.text) {
      svg
        .append("text")
        .attr("x", spec.title.align === "center" ? width / 2 : spec.title.align === "right" ? width - margin.right : margin.left)
        .attr("y", margin.top - 12)
        .attr("text-anchor", spec.title.align === "center" ? "middle" : spec.title.align === "right" ? "end" : "start")
        .style("font-family", spec.title.font.family)
        .style("font-size", `${spec.title.font.size}px`)
        .style("font-weight", spec.title.font.weight)
        .style("fill", spec.title.font.color)
        .text(spec.title.text);
    }
  }, [spec, data, width, height]);

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      style={{ background: spec.style.background }}
    />
  );
}
