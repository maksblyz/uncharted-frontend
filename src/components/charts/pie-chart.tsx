"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import type { ChartSpec, DataRow } from "@/types";

interface Props {
  spec: ChartSpec;
  data: DataRow[];
  width: number;
  height: number;
}

interface PieEntry {
  label: string;
  value: number;
}

export function PieChart({ spec, data, width, height }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const { margin } = spec.dimensions;
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;
    const radius = Math.min(innerW, innerH) / 2;

    const g = svg
      .append("g")
      .attr("transform", `translate(${width / 2},${margin.top + innerH / 2})`);

    const sliceChannel = spec.encoding.slice;
    const valueChannel = spec.encoding.value;
    if (!sliceChannel || !valueChannel) return;

    const grouped = d3.rollup(
      data,
      (v) => d3.sum(v, (d) => Number(d[valueChannel.column]) || 0),
      (d) => String(d[sliceChannel.column])
    );

    const entries: PieEntry[] = Array.from(grouped, ([label, value]) => ({
      label,
      value,
    }));

    const pie = d3
      .pie<PieEntry>()
      .value((d) => d.value)
      .sort(null);

    const arc = d3
      .arc<d3.PieArcDatum<PieEntry>>()
      .innerRadius(0)
      .outerRadius(radius)
      .padAngle(0.02)
      .cornerRadius(3);

    const labelArc = d3
      .arc<d3.PieArcDatum<PieEntry>>()
      .innerRadius(radius * 0.6)
      .outerRadius(radius * 0.6);

    const color = d3
      .scaleOrdinal<string>()
      .domain(entries.map((d) => d.label))
      .range(spec.style.palette);

    const arcs = g.selectAll(".arc").data(pie(entries)).join("g").attr("class", "arc");

    arcs
      .append("path")
      .attr("d", arc)
      .attr("fill", (d) => color(d.data.label))
      .attr("stroke", spec.style.background)
      .attr("stroke-width", 2);

    arcs
      .append("text")
      .attr("transform", (d) => `translate(${labelArc.centroid(d)})`)
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .style("font-family", spec.style.font.family)
      .style("font-size", "11px")
      .style("font-weight", "500")
      .style("fill", "#ffffff")
      .text((d) => (d.endAngle - d.startAngle > 0.3 ? d.data.label : ""));

    if (spec.legend.show) {
      const legendG = svg
        .append("g")
        .attr("transform", `translate(${margin.left},${height - margin.bottom + 10})`);

      entries.forEach((entry, i) => {
        const itemG = legendG
          .append("g")
          .attr("transform", `translate(${i * 100},0)`);

        itemG
          .append("rect")
          .attr("width", 10)
          .attr("height", 10)
          .attr("rx", 2)
          .attr("fill", color(entry.label));

        itemG
          .append("text")
          .attr("x", 14)
          .attr("y", 9)
          .style("font-family", spec.legend.font.family)
          .style("font-size", `${spec.legend.font.size}px`)
          .style("fill", spec.legend.font.color)
          .text(entry.label);
      });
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
