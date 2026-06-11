import { Stepper } from "@/registry/emboss/ui/stepper";

export default function StepperHero() {
  return (
    <Stepper defaultValue={64} min={0} max={127} aria-label="MIDI velocity" />
  );
}
