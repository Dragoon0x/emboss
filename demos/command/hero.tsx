import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/emboss/ui/command";
import { Kbd } from "@/registry/emboss/ui/kbd";

export default function CommandHero() {
  return (
    <Command className="max-w-sm shadow-float-1">
      <CommandInput placeholder="Type a command…" aria-label="Command search" />
      <CommandList>
        <CommandEmpty>Nothing on the bench matches.</CommandEmpty>
        <CommandGroup heading="Transport">
          <CommandItem value="Play" keywords={["start"]}>
            Play
            <Kbd className="ms-auto">Space</Kbd>
          </CommandItem>
          <CommandItem value="Record" keywords={["capture"]}>
            Record
            <Kbd className="ms-auto">R</Kbd>
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Edit">
          <CommandItem value="Duplicate channel">Duplicate channel</CommandItem>
          <CommandItem value="Normalize" keywords={["gain", "level"]}>
            Normalize
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
