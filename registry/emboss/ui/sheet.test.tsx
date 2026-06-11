import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { setReducedMotion } from "@/tests/setup";
import { Button } from "./button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "./sheet";

function renderSheet(side?: React.ComponentProps<typeof SheetContent>["side"]) {
  return render(
    <Sheet>
      <SheetTrigger render={<Button>Open patch bay</Button>} />
      <SheetContent side={side}>
        <SheetTitle>Patch bay</SheetTitle>
        <SheetDescription>Route signals between modules.</SheetDescription>
      </SheetContent>
    </Sheet>,
  );
}

describe("Sheet", () => {
  it("opens an accessible edge tray", async () => {
    const user = userEvent.setup();
    renderSheet();

    await user.click(screen.getByRole("button", { name: "Open patch bay" }));
    const sheet = await screen.findByRole("dialog");
    expect(sheet).toHaveAccessibleName("Patch bay");
    await expectNoViolations(document.body);
  });

  it("dismisses with Escape and restores trigger focus", async () => {
    const user = userEvent.setup();
    renderSheet();

    const trigger = screen.getByRole("button", { name: "Open patch bay" });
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
    renderSheet("left");

    await user.click(screen.getByRole("button", { name: "Open patch bay" }));
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
