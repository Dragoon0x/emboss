import { Knob } from "@/registry/emboss/ui/knob";

export function Example() {
  return (
    <Knob defaultValue={64} min={0} max={127} aria-label="Filter cutoff" />
  );
}
