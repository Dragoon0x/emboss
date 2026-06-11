import { Button } from "@/registry/emboss/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/emboss/ui/dropdown-menu";

export default function DropdownMenuHero() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button>Channel options</Button>} />
      <DropdownMenuContent>
        <DropdownMenuLabel>Drum bus</DropdownMenuLabel>
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem defaultChecked>Solo</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Mute</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          Delete channel
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
