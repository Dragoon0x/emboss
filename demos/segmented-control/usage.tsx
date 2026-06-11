import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/emboss/ui/segmented-control";

export function Example() {
  return (
    <SegmentedControl defaultValue="m" aria-label="Size">
      <SegmentedControlItem value="s">S</SegmentedControlItem>
      <SegmentedControlItem value="m">M</SegmentedControlItem>
      <SegmentedControlItem value="l">L</SegmentedControlItem>
    </SegmentedControl>
  );
}
