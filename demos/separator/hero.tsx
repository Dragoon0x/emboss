import { Separator } from "@/registry/emboss/ui/separator";

export default function SeparatorHero() {
  return (
    <div className="w-full max-w-sm text-sm">
      <p className="font-medium text-ink">Input stage</p>
      <p className="text-ink-muted">Gain, phase, high-pass.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-ink-muted">
        <span>Solo</span>
        <Separator orientation="vertical" />
        <span>Mute</span>
        <Separator orientation="vertical" />
        <span>Arm</span>
      </div>
    </div>
  );
}
