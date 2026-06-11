import { ThinkingIndicator } from "@/registry/emboss/ui/thinking-indicator";

export default function ThinkingIndicatorHero() {
  return (
    <div className="flex flex-col items-start gap-3">
      <ThinkingIndicator />
      <ThinkingIndicator label="Searching the registry…" />
    </div>
  );
}
