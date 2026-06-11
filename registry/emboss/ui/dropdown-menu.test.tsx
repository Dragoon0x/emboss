import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { setReducedMotion } from "@/tests/setup";
import { Button } from "./button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";

function renderMenu(onDuplicate = vi.fn()) {
  render(
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button>Channel</Button>} />
      <DropdownMenuContent>
        <DropdownMenuItem onClick={onDuplicate}>Duplicate</DropdownMenuItem>
        <DropdownMenuCheckboxItem defaultChecked>Solo</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  );
  return { onDuplicate };
}

describe("DropdownMenu", () => {
  it("opens an accessible menu", async () => {
    const user = userEvent.setup();
    renderMenu();

    await user.click(screen.getByRole("button", { name: "Channel" }));
    expect(await screen.findByRole("menu")).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", { name: "Duplicate" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Solo" }),
    ).toBeChecked();
    await expectNoViolations(document.body);
  });

  it("activates an item and closes", async () => {
    const user = userEvent.setup();
    const { onDuplicate } = renderMenu();

    await user.click(screen.getByRole("button", { name: "Channel" }));
    await user.click(
      await screen.findByRole("menuitem", { name: "Duplicate" }),
    );
    expect(onDuplicate).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
  });

  it("navigates with arrows and closes on Escape", async () => {
    const user = userEvent.setup();
    renderMenu();

    const trigger = screen.getByRole("button", { name: "Channel" });
    await user.click(trigger);
    await screen.findByRole("menu");

    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Duplicate" })).toHaveAttribute(
      "data-highlighted",
    );

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it("fully unmounts on close under reduced motion", async () => {
    setReducedMotion(true);
    const user = userEvent.setup();
    renderMenu();

    await user.click(screen.getByRole("button", { name: "Channel" }));
    await screen.findByRole("menu");
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
  });
});
