import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("renders an accessible labelled textarea", async () => {
    const { container } = render(
      <Textarea aria-label="Service notes" placeholder="Service notes" />,
    );
    expect(
      screen.getByRole("textbox", { name: "Service notes" }),
    ).toBeInTheDocument();
    await expectNoViolations(container);
  });

  it("accepts typed text", async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Notes" />);
    const field = screen.getByRole("textbox", { name: "Notes" });

    await user.type(field, "Replace the left fader.");
    expect(field).toHaveValue("Replace the left fader.");
  });

  it("blocks input when disabled", async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Notes" disabled defaultValue="Sealed" />);
    const field = screen.getByRole("textbox", { name: "Notes" });

    await user.type(field, "X");
    expect(field).toHaveValue("Sealed");
  });
});
