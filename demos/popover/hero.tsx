import { Button } from "@/registry/emboss/ui/button";
import { Input } from "@/registry/emboss/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/emboss/ui/popover";

export default function PopoverHero() {
  return (
    <Popover>
      <PopoverTrigger render={<Button>Rename channel</Button>} />
      <PopoverContent className="w-72">
        <PopoverTitle>Rename channel</PopoverTitle>
        <PopoverDescription>
          Shown on the strip and in routing.
        </PopoverDescription>
        <Input
          aria-label="Channel name"
          defaultValue="Drum bus"
          className="mt-3"
        />
      </PopoverContent>
    </Popover>
  );
}
