import { Button } from "@/registry/emboss/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/emboss/ui/tooltip";

export function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button size="icon" aria-label="Save" />} />
        <TooltipContent>Save the current preset</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
