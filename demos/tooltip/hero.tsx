import { Button } from "@/registry/emboss/ui/button";
import { Kbd } from "@/registry/emboss/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/emboss/ui/tooltip";

export default function TooltipHero() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button>Save preset</Button>} />
        <TooltipContent>
          Write to slot A <Kbd className="ms-1">⌘</Kbd> <Kbd>S</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
