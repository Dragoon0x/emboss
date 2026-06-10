import { RadioGroup, RadioGroupItem } from "@/registry/emboss/ui/radio-group";

export function Example() {
  return (
    <RadioGroup defaultValue="48" aria-label="Sample rate">
      <RadioGroupItem value="44.1" aria-label="44.1 kHz" />
      <RadioGroupItem value="48" aria-label="48 kHz" />
    </RadioGroup>
  );
}
