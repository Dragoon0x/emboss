import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/emboss/ui/segmented-control";

export default function SegmentedControlHero() {
  return (
    <SegmentedControl defaultValue="stereo" aria-label="Channel width">
      <SegmentedControlItem value="mono">Mono</SegmentedControlItem>
      <SegmentedControlItem value="stereo">Stereo</SegmentedControlItem>
      <SegmentedControlItem value="wide">Wide</SegmentedControlItem>
    </SegmentedControl>
  );
}
