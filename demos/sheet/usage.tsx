import { Button } from "@/registry/emboss/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/registry/emboss/ui/sheet";

export function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button>Open</Button>} />
      <SheetContent side="right">
        <SheetTitle>Patch bay</SheetTitle>
        <SheetDescription>Route signals between modules.</SheetDescription>
      </SheetContent>
    </Sheet>
  );
}
