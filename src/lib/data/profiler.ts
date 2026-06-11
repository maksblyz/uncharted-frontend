import type { ColumnProfile, ColumnType, DataProfile, DataRow } from "@/types";

function profileColumn(name: string, type: ColumnType, rows: DataRow[]): ColumnProfile {
  const values = rows.map((r) => r[name]);
  const nonNull = values.filter((v) => v != null && v !== "");
  const distinctSet = new Set(nonNull.map(String));

  const profile: ColumnProfile = {
    name,
    type,
    distinctCount: distinctSet.size,
    sampleValues: nonNull.slice(0, 5),
    nullCount: values.length - nonNull.length,
  };

  if (type === "number") {
    const nums = nonNull.map(Number).filter((n) => !isNaN(n));
    if (nums.length > 0) {
      profile.min = Math.min(...nums);
      profile.max = Math.max(...nums);
      profile.mean = nums.reduce((a, b) => a + b, 0) / nums.length;
    }
  } else if (type === "date") {
    const dates = nonNull.map((v) => new Date(v as string)).filter((d) => !isNaN(d.getTime()));
    if (dates.length > 0) {
      dates.sort((a, b) => a.getTime() - b.getTime());
      profile.min = dates[0].toISOString();
      profile.max = dates[dates.length - 1].toISOString();
    }
  } else {
    if (nonNull.length > 0) {
      const strings = nonNull.map(String);
      strings.sort();
      profile.min = strings[0];
      profile.max = strings[strings.length - 1];
    }
  }

  return profile;
}

export function buildDataProfile(
  rows: DataRow[],
  headers: string[],
  columnTypes: Record<string, ColumnType>
): DataProfile {
  return {
    rowCount: rows.length,
    columns: headers.map((h) => profileColumn(h, columnTypes[h], rows)),
  };
}
