import { Slider } from "@/registry/emboss/ui/slider";

export default function SliderHero() {
  return (
    <div className="w-full max-w-xs">
      <Slider aria-label="Output gain" defaultValue={62} />
    </div>
  );
}
