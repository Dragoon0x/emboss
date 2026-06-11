import { Button } from "@/registry/emboss/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/registry/emboss/ui/dialog";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button>Open</Button>} />
      <DialogContent>
        <DialogTitle>Write preset</DialogTitle>
        <DialogDescription>This overwrites slot A.</DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost">Cancel</Button>} />
          <Button variant="accent">Write</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
