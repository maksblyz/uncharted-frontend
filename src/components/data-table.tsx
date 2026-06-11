"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useDataStore } from "@/lib/store/data-store";

const MAX_PREVIEW_ROWS = 50;

export function DataTable() {
  const { headers, rows, columnTypes, isLoaded } = useDataStore();

  if (!isLoaded) return null;

  const previewRows = rows.slice(0, MAX_PREVIEW_ROWS);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Data Preview
        </h3>
        <span className="text-xs text-muted-foreground">
          {rows.length} rows &middot; {headers.length} columns
          {rows.length > MAX_PREVIEW_ROWS && ` (showing first ${MAX_PREVIEW_ROWS})`}
        </span>
      </div>
      <ScrollArea className="h-[240px] rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {headers.map((h) => (
                <TableHead key={h} className="text-xs whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    {h}
                    <Badge variant="outline" className="text-[10px] px-1 py-0 font-normal">
                      {columnTypes[h]}
                    </Badge>
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {previewRows.map((row, i) => (
              <TableRow key={i}>
                {headers.map((h) => (
                  <TableCell key={h} className="text-xs py-1.5 whitespace-nowrap max-w-[200px] truncate">
                    {row[h] != null ? String(row[h]) : ""}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
}
