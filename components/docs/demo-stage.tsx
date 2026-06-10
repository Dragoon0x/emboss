import { cn } from "@/lib/utils";

/**
 * The recessed work surface demos sit in. A fixed minimum height is
 * reserved so lazily mounted demos never shift the page.
 */
export function DemoStage({
  children,
  minHeight = 160,
  className,
}: {
  children: React.ReactNode;
  minHeight?: number;
  className?: string;
}) {
  return (
    <div
      data-slot="demo-stage"
      style={{ minHeight }}
      className={cn(
        "flex items-center justify-center rounded-lg bg-well px-6 py-10 shadow-deboss-1",
        className,
      )}
    >
      {children}
    </div>
  );
}
