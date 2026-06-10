import { Kbd } from "@/registry/emboss/ui/kbd";

export default function KbdHero() {
  return (
    <p className="text-sm text-ink-muted">
      Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search, or <Kbd>Esc</Kbd> to close.
    </p>
  );
}
