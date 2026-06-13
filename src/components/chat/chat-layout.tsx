import { cn } from "@/lib/utils";

export const chatContainerClass = "mx-auto w-full max-w-3xl px-4";

export function ChatContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn(chatContainerClass, className)}>{children}</div>;
}
