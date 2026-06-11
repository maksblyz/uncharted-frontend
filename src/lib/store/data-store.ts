import { create } from "zustand";
import type { ColumnType, DataProfile, DataRow } from "@/types";

interface DataState {
  headers: string[];
  rows: DataRow[];
  columnTypes: Record<string, ColumnType>;
  profile: DataProfile | null;
  fileName: string | null;
  isLoaded: boolean;

  setData: (data: {
    headers: string[];
    rows: DataRow[];
    columnTypes: Record<string, ColumnType>;
    profile: DataProfile;
    fileName: string;
  }) => void;
  reset: () => void;
}

export const useDataStore = create<DataState>((set) => ({
  headers: [],
  rows: [],
  columnTypes: {},
  profile: null,
  fileName: null,
  isLoaded: false,

  setData: (data) =>
    set({
      headers: data.headers,
      rows: data.rows,
      columnTypes: data.columnTypes,
      profile: data.profile,
      fileName: data.fileName,
      isLoaded: true,
    }),

  reset: () =>
    set({
      headers: [],
      rows: [],
      columnTypes: {},
      profile: null,
      fileName: null,
      isLoaded: false,
    }),
}));
