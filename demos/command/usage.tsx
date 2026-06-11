import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/emboss/ui/command";

export function Example() {
  return (
    <Command>
      <CommandInput placeholder="Search…" aria-label="Search commands" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Edit">
          <CommandItem value="Copy">Copy</CommandItem>
          <CommandItem value="Paste">Paste</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
