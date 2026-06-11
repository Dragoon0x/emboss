import { cn } from "@/lib/utils";

/**
 * A debossed empty pocket awaiting content, with a slow sheen sweeping
 * across it. Under reduced motion the sheen freezes and the recessed shape
 * alone reads as a placeholder.
 *
 * @example
 * <Skeleton className="h-4 w-40" />
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "relative overflow-hidden rounded-md bg-well shadow-deboss-1 after:absolute after:inset-0 after:animate-sheen after:bg-gradient-to-r after:from-transparent after:via-(--well-glint) after:to-transparent",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
