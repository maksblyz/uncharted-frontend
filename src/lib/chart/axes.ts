import * as d3 from "d3";
import type { AxisSpec, GridSpec } from "@/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyScale = any;

export function renderXAxis(
  g: d3.Selection<SVGGElement, unknown, null, undefined>,
  scale: AnyScale,
  height: number,
  axisSpec: AxisSpec,
  gridSpec: GridSpec
) {
  if (!axisSpec.show) return;

  const axis = d3.axisBottom(scale);
  if (axisSpec.tickCount) axis.ticks(axisSpec.tickCount);

  const axisG = g
    .append("g")
    .attr("transform", `translate(0,${height})`)
    .call(axis);

  axisG
    .selectAll("text")
    .style("font-family", axisSpec.font.family)
    .style("font-size", `${axisSpec.font.size}px`)
    .style("fill", axisSpec.font.color);

  axisG.selectAll("line").style("stroke", "#d1d5db");
  axisG.select(".domain").style("stroke", "#d1d5db");

  if (axisSpec.label) {
    g.append("text")
      .attr("x", (scale.range() as number[])[1] / 2)
      .attr("y", height + 40)
      .attr("text-anchor", "middle")
      .style("font-family", axisSpec.font.family)
      .style("font-size", `${axisSpec.font.size + 1}px`)
      .style("font-weight", "500")
      .style("fill", axisSpec.font.color)
      .text(axisSpec.label);
  }

  if (gridSpec.show) {
    const gridAxis = d3.axisBottom(scale).tickSize(-height).tickFormat(() => "");
    if (axisSpec.tickCount) gridAxis.ticks(axisSpec.tickCount);

    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(gridAxis)
      .selectAll("line")
      .style("stroke", gridSpec.color)
      .style("stroke-width", gridSpec.strokeWidth)
      .style("stroke-dasharray", gridSpec.strokeDash.join(","));

    g.selectAll(".domain").filter((_d, i) => i > 0).remove();
  }
}

export function renderYAxis(
  g: d3.Selection<SVGGElement, unknown, null, undefined>,
  scale: AnyScale,
  width: number,
  axisSpec: AxisSpec,
  gridSpec: GridSpec
) {
  if (!axisSpec.show) return;

  const axis = d3.axisLeft(scale);
  if (axisSpec.tickCount) axis.ticks(axisSpec.tickCount);

  const axisG = g.append("g").call(axis);

  axisG
    .selectAll("text")
    .style("font-family", axisSpec.font.family)
    .style("font-size", `${axisSpec.font.size}px`)
    .style("fill", axisSpec.font.color);

  axisG.selectAll("line").style("stroke", "#d1d5db");
  axisG.select(".domain").style("stroke", "#d1d5db");

  if (axisSpec.label) {
    g.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", -45)
      .attr("x", -(scale.range() as number[])[0] / 2)
      .attr("text-anchor", "middle")
      .style("font-family", axisSpec.font.family)
      .style("font-size", `${axisSpec.font.size + 1}px`)
      .style("font-weight", "500")
      .style("fill", axisSpec.font.color)
      .text(axisSpec.label);
  }

  if (gridSpec.show) {
    const gridAxis = d3.axisLeft(scale).tickSize(-width).tickFormat(() => "");
    if (axisSpec.tickCount) gridAxis.ticks(axisSpec.tickCount);

    g.append("g")
      .call(gridAxis)
      .selectAll("line")
      .style("stroke", gridSpec.color)
      .style("stroke-width", gridSpec.strokeWidth)
      .style("stroke-dasharray", gridSpec.strokeDash.join(","));

    g.selectAll(".domain").filter((_d, i) => i > 0).remove();
  }
}
