import { Button } from "@/registry/emboss/ui/button";
import { Input } from "@/registry/emboss/ui/input";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/emboss/ui/segmented-control";

const TILES = [
  {
    title: "Raised = available",
    caption: "Things you can press rest off the surface.",
    demo: <Button>Hover, then press</Button>,
  },
  {
    title: "Latched = selected",
    caption: "Chosen things sit pressed into the chassis.",
    demo: (
      <SegmentedControl defaultValue="b" aria-label="Latched example">
        <SegmentedControlItem value="a">A</SegmentedControlItem>
        <SegmentedControlItem value="b">B</SegmentedControlItem>
        <SegmentedControlItem value="c">C</SegmentedControlItem>
      </SegmentedControl>
    ),
  },
  {
    title: "Recessed = receives",
    caption: "Wells take input; focus brightens the floor.",
    demo: <Input aria-label="Recessed example" placeholder="Type here" />,
  },
] as const;

/** The thesis, compressed into three live tiles. */
export function GrammarStrip() {
  return (
    <section
      id="depth"
      aria-labelledby="grammar-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <h2 id="grammar-heading" className="sr-only">
        The grammar of depth
      </h2>
      <div className="grid gap-4 rounded-xl bg-surface-1 p-4 shadow-deboss-1 sm:grid-cols-3 sm:p-6">
        {TILES.map((tile) => (
          <figure
            key={tile.title}
            className="flex flex-col gap-4 rounded-lg bg-surface-2 p-5 shadow-emboss-1"
          >
            <div className="flex min-h-24 items-center justify-center">
              {tile.demo}
            </div>
            <figcaption>
              <p className="text-sm font-semibold text-ink">{tile.title}</p>
              <p className="mt-1 text-sm text-ink-muted">{tile.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-center text-ink-muted">
        One rule, everywhere:{" "}
        <span className="font-medium text-ink">
          the z-axis is the state machine.
        </span>
      </p>
    </section>
  );
}
