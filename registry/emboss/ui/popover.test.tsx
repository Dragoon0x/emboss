import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { setReducedMotion } from "@/tests/setup";
import { Button } from "./button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";

function renderPopover() {
  return render(
    <Popover>
      <PopoverTrigger render={<Button>Calibrate</Button>} />
      <PopoverContent>
        <PopoverTitle>Calibration</PopoverTitle>
        <PopoverDescription>Adjust the reference level.</PopoverDescription>
      </PopoverContent>
    </Popover>,
  );
}

describe("Popover", () => {
  it("opens an accessible panel wired to title and description", async () => {
    const user = userEvent.setup();
    renderPopover();

    await user.click(screen.getByRole("button", { name: "Calibrate" }));
    const popover = await screen.findByRole("dialog");
    expect(popover).toHaveAccessibleName("Calibration");
    expect(popover).toHaveAccessibleDescription("Adjust the reference level.");
    await expectNoViolations(document.body);
  });

  it("closes on Escape and returns focus", async () => {
    const user = userEvent.setup();
    renderPopover();

    const trigger = screen.getByRole("button", { name: "Calibrate" });
    await user.click(trigger);
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it("fully unmounts on close under reduced motion", async () => {
    setReducedMotion(true);
    const user = userEvent.setup();
    renderPopover();

    await user.click(screen.getByRole("button", { name: "Calibrate" }));
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
