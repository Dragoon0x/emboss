import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command";

function renderCommand(onCopy = vi.fn(), onPaste = vi.fn()) {
  render(
    <Command>
      <CommandInput placeholder="Search…" aria-label="Search commands" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Edit">
          <CommandItem value="Copy" keywords={["clipboard"]} onSelect={onCopy}>
            Copy
          </CommandItem>
          <CommandItem value="Paste" onSelect={onPaste}>
            Paste
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="View">
          <CommandItem value="Zoom in">Zoom in</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>,
  );
  return { onCopy, onPaste };
}

describe("Command", () => {
  it("renders an accessible combobox over a listbox", async () => {
    renderCommand();
    const input = screen.getByRole("combobox", { name: "Search commands" });
    expect(input).toBeInTheDocument();
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(3);
    await expectNoViolations(document.body);
  });

  it("filters items by value and keywords", async () => {
    const user = userEvent.setup();
    renderCommand();

    await user.type(
      screen.getByRole("combobox", { name: "Search commands" }),
      "clip",
    );
    expect(screen.getByRole("option", { name: "Copy" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Paste" })).toBeNull();
    expect(screen.getByText("View")).not.toBeVisible();
  });

  it("shows the empty state when nothing matches", async () => {
    const user = userEvent.setup();
    renderCommand();

    await user.type(
      screen.getByRole("combobox", { name: "Search commands" }),
      "zzz",
    );
    expect(screen.getByText("No results.")).toBeInTheDocument();
    expect(screen.queryAllByRole("option")).toHaveLength(0);
  });

  it("moves the highlight with arrows and selects with Enter", async () => {
    const user = userEvent.setup();
    const { onPaste } = renderCommand();

    const input = screen.getByRole("combobox", { name: "Search commands" });
    await user.click(input);

    expect(screen.getByRole("option", { name: "Copy" })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await user.keyboard("{ArrowDown}");
    const paste = screen.getByRole("option", { name: "Paste" });
    expect(paste).toHaveAttribute("aria-selected", "true");
    expect(input).toHaveAttribute("aria-activedescendant", paste.id);

    await user.keyboard("{Enter}");
    expect(onPaste).toHaveBeenCalledTimes(1);
  });

  it("selects with a click", async () => {
    const user = userEvent.setup();
    const { onCopy } = renderCommand();

    await user.click(screen.getByRole("option", { name: "Copy" }));
    expect(onCopy).toHaveBeenCalledTimes(1);
  });
});
