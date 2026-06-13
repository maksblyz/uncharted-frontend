import { cn } from "@/lib/utils";

/** Shared neobrutal utility classes for the chat UI */
export const neo = {
  box: "border-[3px] border-foreground bg-card shadow-neo",
  boxSm: "border-2 border-foreground bg-card shadow-neo-sm",
  pressable:
    "transition-[transform,box-shadow] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-press active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
  chip: cn(
    "border-2 border-foreground bg-background font-medium shadow-neo-sm",
    "transition-[transform,box-shadow] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-press active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
  ),
  userBubble:
    "border-[3px] border-foreground bg-neo-yellow font-semibold text-foreground shadow-neo-sm",
  fileChip: "border-2 border-foreground bg-neo-blue/40 font-medium shadow-neo-sm",
  errorBox:
    "border-[3px] border-foreground bg-neo-red/30 font-medium text-foreground shadow-neo-sm",
  composer:
    "border-[3px] border-foreground bg-card shadow-neo focus-within:shadow-neo-lg",
  iconBtn:
    "border-2 border-foreground bg-background font-bold shadow-neo-sm hover:translate-x-px hover:translate-y-px hover:shadow-neo-press active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:translate-x-0 disabled:translate-y-0 disabled:shadow-neo-sm",
  sendBtn:
    "border-2 border-foreground bg-neo-pink font-bold text-foreground shadow-neo-sm hover:translate-x-px hover:translate-y-px hover:shadow-neo-press active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50",
  heading: "font-black uppercase tracking-tight",
};
