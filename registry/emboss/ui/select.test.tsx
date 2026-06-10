import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

function renderSelect(props: React.ComponentProps<typeof Select> = {}) {
  return render(
    <Select defaultValue="48" {...props}>
      <SelectTrigger aria-label="Sample rate">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="44.1">44.1 kHz</SelectItem>
        <SelectItem value="48">48 kHz</SelectItem>
        <SelectItem value="96">96 kHz</SelectItem>
      </SelectContent>
    </Select>,
  );
}

describe("Select", () => {
  it("renders an accessible closed select", async () => {
    const { container } = renderSelect();
    expect(
      screen.getByRole("combobox", { name: "Sample rate" }),
    ).toBeInTheDocument();
    await expectNoViolations(container);
  });

  it("opens, highlights, and selects with the keyboard", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderSelect({ onValueChange });

    const trigger = screen.getByRole("combobox", { name: "Sample rate" });
    await user.click(trigger);
    const listbox = await screen.findByRole("listbox");
    expect(listbox).toBeInTheDocument();
    await expectNoViolations(document.body);

    await user.keyboard("{ArrowDown}{Enter}");
    expect(onValueChange).toHaveBeenCalled();
    await waitFor(() => {
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    renderSelect();

    const trigger = screen.getByRole("combobox", { name: "Sample rate" });
    await user.click(trigger);
    await screen.findByRole("listbox");

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it("selects an option with the pointer", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderSelect({ onValueChange });

    await user.click(screen.getByRole("combobox", { name: "Sample rate" }));
    await user.click(await screen.findByRole("option", { name: "96 kHz" }));

    expect(onValueChange).toHaveBeenCalledWith("96", expect.anything());
    await waitFor(() => {
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });
  });
});
