import { StreamingText } from "@/registry/emboss/ui/streaming-text";

export function Example({ partial, done }: { partial: string; done: boolean }) {
  return <StreamingText text={partial} isStreaming={!done} />;
}
