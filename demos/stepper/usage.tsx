import { Stepper } from "@/registry/emboss/ui/stepper";

export function Example() {
  return <Stepper defaultValue={64} min={0} max={127} aria-label="Velocity" />;
}
