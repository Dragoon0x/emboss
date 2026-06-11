import { Button } from "@/registry/emboss/ui/button";
import { toast, Toaster } from "@/registry/emboss/ui/toast";

export function Example() {
  return (
    <>
      <Toaster />
      <Button
        onClick={() => {
          toast.add({
            title: "Preset written",
            description: "Slot A updated.",
          });
        }}
      >
        Write preset
      </Button>
    </>
  );
}
