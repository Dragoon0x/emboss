"use client";

import { RotateCcw } from "lucide-react";
import * as React from "react";
import { Button } from "@/registry/emboss/ui/button";
import { ChatLog, ChatMessage } from "@/registry/emboss/ui/chat-message";
import { StreamingText } from "@/registry/emboss/ui/streaming-text";
import { ThinkingIndicator } from "@/registry/emboss/ui/thinking-indicator";

const REPLY =
  "Aligning now. Azimuth is within tolerance; zenith drifted 0.3° and has been corrected. Writing the result to preset slot A.";

export default function ChatMessageHero() {
  const [revealed, setRevealed] = React.useState(0);
  const [run, setRun] = React.useState(0);
  const thinking = revealed === 0;
  const streaming = revealed < REPLY.length;

  React.useEffect(() => {
    const start = window.setTimeout(() => {
      const id = window.setInterval(() => {
        setRevealed((current) => {
          if (current >= REPLY.length) {
            window.clearInterval(id);
            return current;
          }
          return current + 3;
        });
      }, 30);
    }, 900);
    return () => {
      window.clearTimeout(start);
    };
  }, [run]);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ChatLog aria-label="Demo conversation">
        <ChatMessage from="user">Align the tape heads.</ChatMessage>
        {thinking ? (
          <ThinkingIndicator label="Checking alignment…" />
        ) : (
          <ChatMessage from="assistant">
            <StreamingText
              text={REPLY.slice(0, revealed)}
              isStreaming={streaming}
            />
          </ChatMessage>
        )}
      </ChatLog>
      <Button
        variant="ghost"
        size="sm"
        className="self-end"
        onClick={() => {
          setRevealed(0);
          setRun((current) => current + 1);
        }}
      >
        <RotateCcw /> Replay
      </Button>
    </div>
  );
}
