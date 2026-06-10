import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { RadioGroup, RadioGroupItem } from "./radio-group";

function renderGroup(props: React.ComponentProps<typeof RadioGroup> = {}) {
  return render(
    <RadioGroup aria-label="Sample rate" {...props}>
      <RadioGroupItem value="44.1" aria-label="44.1 kHz" />
      <RadioGroupItem value="48" aria-label="48 kHz" />
      <RadioGroupItem value="96" aria-label="96 kHz" />
    </RadioGroup>,
  );
}

describe("RadioGroup", () => {
  it("renders an accessible radio group", async () => {
    const { container } = renderGroup({ defaultValue: "48" });
    expect(
      screen.getByRole("radiogroup", { name: "Sample rate" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "48 kHz" })).toBeChecked();
    await expectNoViolations(container);
  });

  it("selects with click", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderGroup({ onValueChange });

    await user.click(screen.getByRole("radio", { name: "96 kHz" }));
    expect(screen.getByRole("radio", { name: "96 kHz" })).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith("96", expect.anything());
  });

  it("roves selection with arrow keys", async () => {
    const user = userEvent.setup();
    renderGroup({ defaultValue: "44.1" });

    await user.click(screen.getByRole("radio", { name: "44.1 kHz" }));
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "48 kHz" })).toBeChecked();

    await user.keyboard("{ArrowUp}");
    expect(screen.getByRole("radio", { name: "44.1 kHz" })).toBeChecked();
  });

  it("does not select when disabled", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderGroup({ disabled: true, onValueChange });

    await user.click(screen.getByRole("radio", { name: "48 kHz" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
