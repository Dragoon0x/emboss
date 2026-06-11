import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * A conversation surface with physical turn-taking: user messages are
 * plates placed onto the surface, assistant messages are milled into it.
 * The log container is a polite live region, so appended messages announce
 * themselves without per-token noise.
 *
 * @example
 * <ChatLog aria-label="Conversation">
 *   <ChatMessage role="user">Align the heads.</ChatMessage>
 *   <ChatMessage role="assistant">Aligning. Azimuth is within tolerance.</ChatMessage>
 * </ChatLog>
 */
function ChatLog({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-log"
      role="log"
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    />
  );
}

const chatMessageVariants = cva(
  "flex max-w-[85%] flex-col gap-1 rounded-lg px-4 py-2.5 text-sm leading-relaxed",
  {
    variants: {
      role: {
        /** A plate you placed onto the surface. */
        user: "self-end bg-surface-2 text-ink shadow-emboss-1",
        /** The machine's engraved output, milled into the surface. */
        assistant: "self-start bg-well text-ink shadow-deboss-1",
        /** Quiet system annotations, flush with the page. */
        system:
          "max-w-full justify-center self-center bg-surface-1 font-mono text-label tracking-label text-ink-faint uppercase shadow-flush",
      },
    },
    defaultVariants: {
      role: "assistant",
    },
  },
);

export type ChatMessageProps = Omit<React.ComponentProps<"div">, "role"> &
  VariantProps<typeof chatMessageVariants>;

function ChatMessage({ className, role, ...props }: ChatMessageProps) {
  return (
    <div
      data-slot="chat-message"
      data-role={role ?? "assistant"}
      className={cn(chatMessageVariants({ role }), className)}
      {...props}
    />
  );
}

export { ChatLog, ChatMessage };
