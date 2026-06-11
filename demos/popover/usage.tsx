import { Button } from "@/registry/emboss/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/emboss/ui/popover";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button>Calibrate</Button>} />
      <PopoverContent>
        <PopoverTitle>Calibration</PopoverTitle>
        <PopoverDescription>Adjust the reference level.</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}
