import { Switch } from "@/registry/emboss/ui/switch";

export default function SwitchDisabled() {
  return (
    <div className="flex items-center gap-4">
      <Switch aria-label="Locked off" disabled />
      <Switch aria-label="Locked on" disabled defaultChecked />
    </div>
  );
}
