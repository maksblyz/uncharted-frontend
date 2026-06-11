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

export function LineChart({ spec, data, width, height }: Props) {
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

    const getX = (d: DataRow): number => {
      if ("bandwidth" in xScale) {
        const bandScale = xScale as d3.ScaleBand<string>;
        return (bandScale(String(d[xChannel.column])) ?? 0) + bandScale.bandwidth() / 2;
      }
      if (xChannel.type === "date") {
        return (xScale as d3.ScaleTime<number, number>)(new Date(d[xChannel.column] as string));
      }
      return (xScale as d3.ScaleLinear<number, number>)(Number(d[xChannel.column]));
    };

    const getY = (d: DataRow): number => yScale(Number(d[yChannel.column]) || 0);

    const sortedData = [...data].sort((a, b) => {
      const aVal = a[xChannel.column];
      const bVal = b[xChannel.column];
      if (xChannel.type === "date") return new Date(aVal as string).getTime() - new Date(bVal as string).getTime();
      if (xChannel.type === "number") return Number(aVal) - Number(bVal);
      return String(aVal).localeCompare(String(bVal));
    });

    const lineGen = d3.line<DataRow>().x(getX).y(getY).curve(d3.curveMonotoneX);

    g.append("path")
      .datum(sortedData)
      .attr("fill", "none")
      .attr("stroke", spec.style.palette[0])
      .attr("stroke-width", 2.5)
      .attr("d", lineGen);

    g.selectAll(".dot")
      .data(sortedData)
      .join("circle")
      .attr("class", "dot")
      .attr("cx", getX)
      .attr("cy", getY)
      .attr("r", 3.5)
      .attr("fill", spec.style.palette[0])
      .attr("stroke", spec.style.background)
      .attr("stroke-width", 1.5);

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
