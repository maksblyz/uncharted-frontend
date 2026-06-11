import { create } from "zustand";
import type { ChartSpec, ChartType } from "@/types";
import { getDefaultSpec } from "@/lib/chart/defaults";

function deepMerge<T extends Record<string, unknown>>(target: T, source: Partial<T>): T {
  const result = { ...target };
  for (const key of Object.keys(source) as (keyof T)[]) {
    const srcVal = source[key];
    const tgtVal = target[key];
    if (
      srcVal &&
      typeof srcVal === "object" &&
      !Array.isArray(srcVal) &&
      tgtVal &&
      typeof tgtVal === "object" &&
      !Array.isArray(tgtVal)
    ) {
      result[key] = deepMerge(
        tgtVal as Record<string, unknown>,
        srcVal as Record<string, unknown>
      ) as T[keyof T];
    } else if (srcVal !== undefined) {
      result[key] = srcVal as T[keyof T];
    }
  }
  return result;
}

const MAX_HISTORY = 50;

interface SpecState {
  spec: ChartSpec;
  history: ChartSpec[];
  future: ChartSpec[];

  updateSpec: (patch: Record<string, unknown>) => void;
  setSpec: (spec: ChartSpec) => void;
  setChartType: (chartType: ChartType) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const useSpecStore = create<SpecState>((set, get) => ({
  spec: getDefaultSpec("bar"),
  history: [],
  future: [],
  canUndo: false,
  canRedo: false,

  updateSpec: (patch) => {
    const { spec, history } = get();
    const newHistory = [...history, structuredClone(spec)].slice(-MAX_HISTORY);
    const newSpec = deepMerge(spec as unknown as Record<string, unknown>, patch) as unknown as ChartSpec;
    set({
      spec: newSpec,
      history: newHistory,
      future: [],
      canUndo: true,
      canRedo: false,
    });
  },

  setSpec: (newSpec) => {
    const { spec, history } = get();
    const newHistory = [...history, structuredClone(spec)].slice(-MAX_HISTORY);
    set({
      spec: structuredClone(newSpec),
      history: newHistory,
      future: [],
      canUndo: true,
      canRedo: false,
    });
  },

  setChartType: (chartType) => {
    const { spec, history } = get();
    const newHistory = [...history, structuredClone(spec)].slice(-MAX_HISTORY);
    const newSpec = getDefaultSpec(chartType);
    newSpec.encoding = spec.encoding;
    newSpec.title = spec.title;
    set({
      spec: newSpec,
      history: newHistory,
      future: [],
      canUndo: true,
      canRedo: false,
    });
  },

  undo: () => {
    const { spec, history, future } = get();
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    set({
      spec: prev,
      history: history.slice(0, -1),
      future: [structuredClone(spec), ...future],
      canUndo: history.length > 1,
      canRedo: true,
    });
  },

  redo: () => {
    const { spec, history, future } = get();
    if (future.length === 0) return;
    const next = future[0];
    set({
      spec: next,
      history: [...history, structuredClone(spec)],
      future: future.slice(1),
      canUndo: true,
      canRedo: future.length > 1,
    });
  },
}));
