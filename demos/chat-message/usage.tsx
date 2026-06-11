import { ChatLog, ChatMessage } from "@/registry/emboss/ui/chat-message";

export function Example() {
  return (
    <ChatLog aria-label="Conversation">
      <ChatMessage from="user">Align the heads.</ChatMessage>
      <ChatMessage from="assistant">
        Aligning. Azimuth is within tolerance.
      </ChatMessage>
    </ChatLog>
  );
}
