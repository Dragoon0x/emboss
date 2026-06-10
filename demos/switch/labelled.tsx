import { Switch } from "@/registry/emboss/ui/switch";

export default function SwitchLabelled() {
  return (
    <div className="flex items-center gap-3">
      <Switch id="phantom-power" />
      <label htmlFor="phantom-power" className="text-sm font-medium">
        Phantom power
      </label>
    </div>
  );
}
