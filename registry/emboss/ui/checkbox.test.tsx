import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  it("renders accessibly in both states", async () => {
    const unchecked = render(<Checkbox aria-label="Enable limiter" />);
    expect(
      screen.getByRole("checkbox", { name: "Enable limiter" }),
    ).not.toBeChecked();
    await expectNoViolations(unchecked.container);
    unchecked.unmount();

    const checked = render(
      <Checkbox aria-label="Enable limiter" defaultChecked />,
    );
    expect(
      screen.getByRole("checkbox", { name: "Enable limiter" }),
    ).toBeChecked();
    await expectNoViolations(checked.container);
  });

  it("toggles with click and Space", async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label="Limiter" />);
    const checkbox = screen.getByRole("checkbox", { name: "Limiter" });

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    checkbox.focus();
    await user.keyboard(" ");
    expect(checkbox).not.toBeChecked();
  });

  it("works as a controlled component", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();

    function Harness() {
      const [checked, setChecked] = React.useState(false);
      return (
        <Checkbox
          aria-label="Limiter"
          checked={checked}
          onCheckedChange={(next) => {
            onCheckedChange(next);
            setChecked(next);
          }}
        />
      );
    }

    render(<Harness />);
    await user.click(screen.getByRole("checkbox", { name: "Limiter" }));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("checkbox", { name: "Limiter" })).toBeChecked();
  });

  it("exposes the indeterminate state", () => {
    render(<Checkbox aria-label="Subset" indeterminate />);
    expect(screen.getByRole("checkbox", { name: "Subset" })).toHaveAttribute(
      "aria-checked",
      "mixed",
    );
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Checkbox
        aria-label="Limiter"
        disabled
        onCheckedChange={onCheckedChange}
      />,
    );
    await user.click(screen.getByRole("checkbox", { name: "Limiter" }));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("participates in forms", () => {
    render(
      <form aria-label="settings">
        <Checkbox
          aria-label="Limiter"
          name="limiter"
          value="on"
          defaultChecked
        />
      </form>,
    );
    const form = document.querySelector("form");
    if (!form) throw new Error("form not rendered");
    const data = new FormData(form);
    expect(data.get("limiter")).toBe("on");
  });
});
