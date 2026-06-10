"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const inputVariants = cva(
  "w-full min-w-0 rounded-sm bg-well text-ink shadow-deboss-1 focus-ring transition-[background-color,box-shadow] duration-(--duration-release) ease-(--ease-release) selection:bg-accent selection:text-accent-fg placeholder:text-ink-faint focus-visible:bg-surface-1 disabled:pointer-events-none disabled:opacity-50 aria-invalid:text-danger aria-invalid:shadow-deboss-2 aria-invalid:placeholder:text-danger/60",
  {
    variants: {
      size: {
        sm: "h-(--control-sm) px-2.5 text-sm",
        md: "h-(--control-md) px-3 text-sm",
        lg: "h-(--control-lg) px-3.5 text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type InputProps = Omit<React.ComponentProps<typeof BaseInput>, "size"> &
  VariantProps<typeof inputVariants>;

/**
 * A recessed text well. Focus brightens the floor of the well and powers the
 * focus ring; invalid state deepens the recess and inks the text in danger.
 * Composes with Base UI Field for label and message wiring.
 *
 * @example
 * <Input placeholder="Serial number" />
 */
function Input({ className, size, ...props }: InputProps) {
  return (
    <BaseInput
      data-slot="input"
      className={cn(inputVariants({ size }), className)}
      {...props}
    />
  );
}

export { Input };
