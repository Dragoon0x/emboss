import { Button } from "@/registry/emboss/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/registry/emboss/ui/sheet";
import { Switch } from "@/registry/emboss/ui/switch";

export default function SheetHero() {
  return (
    <Sheet>
      <SheetTrigger render={<Button>Open patch bay</Button>} />
      <SheetContent>
        <SheetTitle>Patch bay</SheetTitle>
        <SheetDescription>Route signals between modules.</SheetDescription>
        <div className="mt-4 flex flex-col gap-3">
          {["Reverb send", "Delay send", "Sidechain"].map((label) => (
            <label
              key={label}
              className="flex items-center justify-between gap-3 text-sm"
            >
              {label}
              <Switch aria-label={label} />
            </label>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
