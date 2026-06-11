"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import type { ChartSpec, DataRow } from "@/types";
import { buildYScale } from "@/lib/chart/scales";
import { renderXAxis, renderYAxis } from "@/lib/chart/axes";

interface Props {
  spec: ChartSpec;
  data: DataRow[];
  width: number;
  height: number;
}

export function ScatterChart({ spec, data, width, height }: Props) {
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

    const xChannel = spec.encoding.x;
    const yChannel = spec.encoding.y;
    if (!xChannel || !yChannel) return;

    const xValues = data.map((d) => Number(d[xChannel.column])).filter((v) => !isNaN(v));
    const xExtent = d3.extent(xValues) as [number, number];
    const xScale = d3.scaleLinear().domain(xExtent).nice().range([0, innerW]);

    const yScale = buildYScale(spec, data, innerH);

    renderYAxis(g, yScale, innerW, spec.axes.y, spec.style.grid);
    renderXAxis(g, xScale, innerH, spec.axes.x, spec.style.grid);

    const sizeChannel = spec.encoding.size;
    let sizeScale: d3.ScaleLinear<number, number> | null = null;
    if (sizeChannel) {
      const sizeValues = data.map((d) => Number(d[sizeChannel.column])).filter((v) => !isNaN(v));
      const sizeExtent = d3.extent(sizeValues) as [number, number];
      sizeScale = d3.scaleLinear().domain(sizeExtent).range([3, 15]);
    }

    const colorChannel = spec.encoding.color;
    let colorScale: d3.ScaleOrdinal<string, string> | null = null;
    if (colorChannel) {
      const categories = [...new Set(data.map((d) => String(d[colorChannel.column])))];
      colorScale = d3.scaleOrdinal<string, string>().domain(categories).range(spec.style.palette);
    }

    g.selectAll(".dot")
      .data(data)
      .join("circle")
      .attr("class", "dot")
      .attr("cx", (d) => xScale(Number(d[xChannel.column]) || 0))
      .attr("cy", (d) => yScale(Number(d[yChannel.column]) || 0))
      .attr("r", (d) =>
        sizeScale && sizeChannel
          ? sizeScale(Number(d[sizeChannel.column]) || 0)
          : 5
      )
      .attr("fill", (d) =>
        colorScale && colorChannel
          ? colorScale(String(d[colorChannel.column]))
          : spec.style.palette[0]
      )
      .attr("opacity", 0.7)
      .attr("stroke", spec.style.background)
      .attr("stroke-width", 1);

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
