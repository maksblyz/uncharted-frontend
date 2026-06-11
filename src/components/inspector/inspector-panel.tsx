"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ColorPicker } from "./color-picker";
import { useSpecStore } from "@/lib/store/spec-store";
import { useDataStore } from "@/lib/store/data-store";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h3>
      {children}
    </div>
  );
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <Label className="text-xs shrink-0">{label}</Label>
      <div className="flex items-center gap-1.5">{children}</div>
    </div>
  );
}

export function InspectorPanel() {
  const { spec, updateSpec } = useSpecStore();
  const { headers, isLoaded } = useDataStore();

  if (!isLoaded) {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        Upload a CSV to configure the chart.
      </div>
    );
  }

  const isPie = spec.chartType === "pie";

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-5">
        {/* Title */}
        <Section title="Title">
          <Input
            value={spec.title.text}
            onChange={(e) => updateSpec({ title: { ...spec.title, text: e.target.value } })}
            placeholder="Chart title"
            className="h-8 text-sm"
          />
          <FieldRow label="Align">
            <Select
              value={spec.title.align}
              onValueChange={(v) => updateSpec({ title: { ...spec.title, align: v as "left" | "center" | "right" } })}
            >
              <SelectTrigger className="h-7 w-24 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="right">Right</SelectItem>
              </SelectContent>
            </Select>
          </FieldRow>
        </Section>

        <Separator />

        {/* Data Mapping */}
        <Section title="Data Mapping">
          {isPie ? (
            <>
              <FieldRow label="Slice">
                <Select
                  value={spec.encoding.slice?.column ?? ""}
                  onValueChange={(col) =>
                    updateSpec({
                      encoding: {
                        ...spec.encoding,
                        slice: { column: col, type: "string" },
                      },
                    })
                  }
                >
                  <SelectTrigger className="h-7 w-32 text-xs">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {headers.map((h) => (
                      <SelectItem key={h} value={h}>{h}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldRow>
              <FieldRow label="Value">
                <Select
                  value={spec.encoding.value?.column ?? ""}
                  onValueChange={(col) =>
                    updateSpec({
                      encoding: {
                        ...spec.encoding,
                        value: { column: col, type: "number" },
                      },
                    })
                  }
                >
                  <SelectTrigger className="h-7 w-32 text-xs">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {headers.map((h) => (
                      <SelectItem key={h} value={h}>{h}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldRow>
            </>
          ) : (
            <>
              <FieldRow label="X Axis">
                <Select
                  value={spec.encoding.x?.column ?? ""}
                  onValueChange={(col) =>
                    updateSpec({
                      encoding: {
                        ...spec.encoding,
                        x: { column: col, type: "string" },
                      },
                    })
                  }
                >
                  <SelectTrigger className="h-7 w-32 text-xs">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {headers.map((h) => (
                      <SelectItem key={h} value={h}>{h}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldRow>
              <FieldRow label="Y Axis">
                <Select
                  value={spec.encoding.y?.column ?? ""}
                  onValueChange={(col) =>
                    updateSpec({
                      encoding: {
                        ...spec.encoding,
                        y: { column: col, type: "number" },
                      },
                    })
                  }
                >
                  <SelectTrigger className="h-7 w-32 text-xs">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {headers.map((h) => (
                      <SelectItem key={h} value={h}>{h}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldRow>
            </>
          )}
        </Section>

        <Separator />

        {/* Colors */}
        <Section title="Colors">
          <FieldRow label="Background">
            <ColorPicker
              color={spec.style.background}
              onChange={(c) => updateSpec({ style: { ...spec.style, background: c } })}
            />
          </FieldRow>
          <div className="space-y-1.5">
            <Label className="text-xs">Palette</Label>
            <div className="flex flex-wrap gap-1.5">
              {spec.style.palette.map((color, i) => (
                <ColorPicker
                  key={i}
                  color={color}
                  onChange={(c) => {
                    const newPalette = [...spec.style.palette];
                    newPalette[i] = c;
                    updateSpec({ style: { ...spec.style, palette: newPalette } });
                  }}
                />
              ))}
            </div>
          </div>
        </Section>

        <Separator />

        {/* Grid & Axes */}
        {!isPie && (
          <>
            <Section title="Grid & Axes">
              <FieldRow label="Show Grid">
                <Switch
                  checked={spec.style.grid.show}
                  onCheckedChange={(v) =>
                    updateSpec({ style: { ...spec.style, grid: { ...spec.style.grid, show: v } } })
                  }
                />
              </FieldRow>
              <FieldRow label="X Axis">
                <Switch
                  checked={spec.axes.x.show}
                  onCheckedChange={(v) =>
                    updateSpec({ axes: { ...spec.axes, x: { ...spec.axes.x, show: v } } })
                  }
                />
              </FieldRow>
              <FieldRow label="Y Axis">
                <Switch
                  checked={spec.axes.y.show}
                  onCheckedChange={(v) =>
                    updateSpec({ axes: { ...spec.axes, y: { ...spec.axes.y, show: v } } })
                  }
                />
              </FieldRow>
              <FieldRow label="X Label">
                <Input
                  value={spec.axes.x.label}
                  onChange={(e) =>
                    updateSpec({ axes: { ...spec.axes, x: { ...spec.axes.x, label: e.target.value } } })
                  }
                  placeholder="Label"
                  className="h-7 w-32 text-xs"
                />
              </FieldRow>
              <FieldRow label="Y Label">
                <Input
                  value={spec.axes.y.label}
                  onChange={(e) =>
                    updateSpec({ axes: { ...spec.axes, y: { ...spec.axes.y, label: e.target.value } } })
                  }
                  placeholder="Label"
                  className="h-7 w-32 text-xs"
                />
              </FieldRow>
            </Section>
            <Separator />
          </>
        )}

        {/* Legend */}
        <Section title="Legend">
          <FieldRow label="Show">
            <Switch
              checked={spec.legend.show}
              onCheckedChange={(v) =>
                updateSpec({ legend: { ...spec.legend, show: v } })
              }
            />
          </FieldRow>
          {spec.legend.show && (
            <FieldRow label="Position">
              <Select
                value={spec.legend.position}
                onValueChange={(v) =>
                  updateSpec({ legend: { ...spec.legend, position: v as "top" | "bottom" | "left" | "right" } })
                }
              >
                <SelectTrigger className="h-7 w-24 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="top">Top</SelectItem>
                  <SelectItem value="bottom">Bottom</SelectItem>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </FieldRow>
          )}
        </Section>
      </div>
    </ScrollArea>
  );
}
