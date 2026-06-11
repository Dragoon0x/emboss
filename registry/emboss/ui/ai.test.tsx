/**
 * Behavior tests for the AI primitives: chat-message, thinking-indicator,
 * and streaming-text.
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { ChatLog, ChatMessage } from "./chat-message";
import { StreamingText } from "./streaming-text";
import { ThinkingIndicator } from "./thinking-indicator";

describe("ChatMessage", () => {
  it("renders a polite log with physical turn-taking", async () => {
    const { container } = render(
      <ChatLog aria-label="Conversation">
        <ChatMessage from="user">Align the heads.</ChatMessage>
        <ChatMessage from="assistant">
          Aligning. Azimuth is within tolerance.
        </ChatMessage>
        <ChatMessage from="system">Session resumed</ChatMessage>
      </ChatLog>,
    );

    const log = screen.getByRole("log", { name: "Conversation" });
    expect(log).toBeInTheDocument();
    expect(screen.getByText("Align the heads.")).toHaveAttribute(
      "data-from",
      "user",
    );
    expect(
      screen.getByText("Aligning. Azimuth is within tolerance."),
    ).toHaveAttribute("data-from", "assistant");
    await expectNoViolations(container);
  });
});

describe("ThinkingIndicator", () => {
  it("announces as a status region with visible text", async () => {
    const { container } = render(
      <ThinkingIndicator label="Searching the registry…" />,
    );
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Searching the registry…");
    await expectNoViolations(container);
  });

  it("defaults its label", () => {
    render(<ThinkingIndicator />);
    expect(screen.getByRole("status")).toHaveTextContent("Thinking…");
  });
});

describe("StreamingText", () => {
  it("reports busy while streaming and settles after", () => {
    const { rerender, container } = render(
      <StreamingText text="Calibration in prog" isStreaming />,
    );
    const region = container.querySelector('[data-slot="streaming-text"]');
    expect(region).toHaveAttribute("aria-busy", "true");
    expect(region).toHaveAttribute("data-streaming");

    rerender(<StreamingText text="Calibration in progress." />);
    expect(region).not.toHaveAttribute("aria-busy");
    expect(region).not.toHaveAttribute("data-streaming");
    expect(region).toHaveTextContent("Calibration in progress.");
  });
});
