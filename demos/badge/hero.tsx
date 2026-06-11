import { Badge } from "@/registry/emboss/ui/badge";

export default function BadgeHero() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>Rev 1.0</Badge>
      <Badge variant="accent">New</Badge>
      <Badge variant="positive">Calibrated</Badge>
      <Badge variant="warning">Drifting</Badge>
      <Badge variant="danger">Clipping</Badge>
      <Badge variant="outline">Spare</Badge>
    </div>
  );
}
