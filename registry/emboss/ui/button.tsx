"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { cva, type VariantProps } from "class-variance-authority";
import { usePress } from "@/registry/emboss/hooks/use-press";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap focus-ring transition-[translate,box-shadow,background-color,color] duration-(--duration-release) ease-(--ease-release) select-none disabled:pointer-events-none disabled:opacity-50 data-pressed:translate-[calc(var(--away-x)*1px)_calc(var(--away-y)*1px)] data-pressed:duration-(--duration-press) data-pressed:ease-(--ease-press) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-surface-2 text-ink shadow-emboss-1 hover:shadow-emboss-2 data-pressed:shadow-flush",
        accent:
          "bg-accent text-accent-fg shadow-emboss-1 hover:shadow-emboss-2 data-pressed:bg-accent-deep data-pressed:shadow-flush",
        danger:
          "bg-danger text-danger-fg shadow-emboss-1 hover:shadow-emboss-2 data-pressed:shadow-flush",
        ghost:
          "text-ink hover:bg-surface-1 hover:shadow-flush data-pressed:bg-well data-pressed:shadow-deboss-1",
        link: "h-auto px-0 text-accent underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-(--control-sm) px-3",
        md: "h-(--control-md) px-4",
        lg: "h-(--control-lg) px-5 text-base",
        icon: "size-(--control-md)",
        "icon-sm": "size-(--control-sm)",
        "icon-lg": "size-(--control-lg)",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export type ButtonProps = React.ComponentProps<typeof BaseButton> &
  VariantProps<typeof buttonVariants>;

/**
 * A momentary push button. Rests embossed, lifts on hover, and physically
 * depresses to flush while held — then springs back with a machined
 * overshoot on release. Use `render` to compose it onto another element.
 *
 * @example
 * <Button variant="accent" size="lg">Engage</Button>
 * @example
 * <Button render={<a href="/docs" />}>Docs</Button>
 */
function Button({ className, variant, size, ...props }: ButtonProps) {
  const { pressProps } = usePress({ disabled: props.disabled ?? false });
  return (
    <BaseButton
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...mergeProps(pressProps, props)}
    />
  );
}

export { Button, buttonVariants };
