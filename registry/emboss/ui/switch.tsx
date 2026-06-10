"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "@/lib/utils";

export type SwitchProps = React.ComponentProps<typeof BaseSwitch.Root>;

/**
 * A console slide switch. The thumb travels a milled channel and seats with
 * a sprung settle; engraved I/O glyphs keep the state readable beyond color
 * and position alone.
 *
 * @example
 * <Switch defaultChecked aria-label="Power" />
 */
function Switch({ className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      className={cn(
        "group relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full bg-well-deep shadow-deboss-2 focus-ring transition-colors duration-(--duration-settle) data-checked:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="absolute left-2 font-mono text-[0.5rem] leading-none font-bold text-accent-fg opacity-0 transition-opacity duration-(--duration-settle) group-data-checked:opacity-100"
      >
        I
      </span>
      <span
        aria-hidden
        className="absolute right-1.5 font-mono text-[0.5rem] leading-none font-bold text-ink-faint transition-opacity duration-(--duration-settle) group-data-checked:opacity-0"
      >
        O
      </span>
      <BaseSwitch.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none ms-0.5 size-5 rounded-full bg-surface-3 shadow-emboss-2 transition-[translate] duration-(--duration-settle) ease-(--ease-settle) data-checked:translate-x-4"
      />
    </BaseSwitch.Root>
  );
}

export { Switch };
