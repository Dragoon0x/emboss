import { RadioGroup, RadioGroupItem } from "@/registry/emboss/ui/radio-group";

const rates = [
  { value: "44.1", label: "44.1 kHz" },
  { value: "48", label: "48 kHz" },
  { value: "96", label: "96 kHz" },
];

export default function RadioGroupHero() {
  return (
    <RadioGroup defaultValue="48" aria-label="Sample rate">
      {rates.map((rate) => (
        <div key={rate.value} className="flex items-center gap-2.5">
          <RadioGroupItem value={rate.value} id={`rate-${rate.value}`} />
          <label htmlFor={`rate-${rate.value}`} className="text-sm font-medium">
            {rate.label}
          </label>
        </div>
      ))}
    </RadioGroup>
  );
}
