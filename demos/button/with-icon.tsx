import { ArrowDownToLine, Power } from "lucide-react";
import { Button } from "@/registry/emboss/ui/button";

export default function ButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="accent">
        <Power /> Engage
      </Button>
      <Button>
        <ArrowDownToLine /> Download
      </Button>
    </div>
  );
}
