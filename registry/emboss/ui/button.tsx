import { Button as BaseButton } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap focus-ring transition-[translate,box-shadow,background-color,color] duration-(--duration-release) ease-(--ease-release) select-none active:translate-[calc(var(--away-x)*1px)_calc(var(--away-y)*1px)] active:duration-(--duration-press) active:ease-(--ease-press) disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-surface-2 text-ink shadow-emboss-1 hover:shadow-emboss-2 active:shadow-flush",
        accent:
          "bg-accent text-accent-fg shadow-emboss-1 hover:shadow-emboss-2 active:bg-accent-deep active:shadow-flush",
        danger:
          "bg-danger text-danger-fg shadow-emboss-1 hover:shadow-emboss-2 active:shadow-flush",
        ghost:
          "text-ink hover:bg-surface-1 hover:shadow-flush active:bg-well active:shadow-deboss-1",
        link: "h-auto px-0 text-accent-ink underline-offset-4 hover:underline active:translate-none",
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
 * depresses to flush while held — pointer or Space alike — then springs
 * back with a machined overshoot. Server-safe: the press physics are pure
 * CSS. For links styled as buttons, put `buttonVariants` classes on the
 * anchor so it keeps link semantics.
 *
 * @example
 * <Button variant="accent" size="lg">Engage</Button>
 * @example
 * // A link dressed as a button keeps link semantics:
 * <a href="/docs" className={buttonVariants({ variant: "accent" })}>Docs</a>
 */
function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <BaseButton
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
