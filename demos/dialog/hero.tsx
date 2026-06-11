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

export default function DialogHero() {
  return (
    <Dialog>
      <DialogTrigger render={<Button>Write preset</Button>} />
      <DialogContent>
        <DialogTitle>Write preset to slot A?</DialogTitle>
        <DialogDescription>
          The current contents of slot A will be overwritten. This cannot be
          undone.
        </DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost">Cancel</Button>} />
          <DialogClose render={<Button variant="accent">Write</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
