import { Textarea } from "@/registry/emboss/ui/textarea";

export default function TextareaHero() {
  return (
    <div className="w-full max-w-sm">
      <Textarea aria-label="Service notes" placeholder="Service notes" />
    </div>
  );
}
