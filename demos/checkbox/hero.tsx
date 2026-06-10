import { Checkbox } from "@/registry/emboss/ui/checkbox";

export default function CheckboxHero() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <Checkbox id="limiter" defaultChecked />
        <label htmlFor="limiter" className="text-sm font-medium">
          Enable limiter
        </label>
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id="dither" />
        <label htmlFor="dither" className="text-sm font-medium">
          Apply dither
        </label>
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id="locked" disabled defaultChecked />
        <label htmlFor="locked" className="text-sm font-medium text-ink-muted">
          Factory preset (locked)
        </label>
      </div>
    </div>
  );
}
