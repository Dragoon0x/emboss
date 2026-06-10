import { cn } from "@/lib/utils";

/**
 * A machined keycap for displaying keyboard shortcuts. Renders a semantic
 * `<kbd>` element with a raised, lit-from-above profile.
 *
 * @example
 * <p>Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search.</p>
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-xs bg-surface-2 px-1.5 font-mono text-[0.6875rem] font-medium text-ink-muted shadow-emboss-1 select-none",
        className,
      )}
      {...props}
    />
  );
}

export { Kbd };
