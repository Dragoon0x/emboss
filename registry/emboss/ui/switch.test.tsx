import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Switch } from "./switch";

describe("Switch", () => {
  it("renders an accessible switch in both states", async () => {
    const { container, rerender } = render(<Switch aria-label="Power" />);
    const control = screen.getByRole("switch", { name: "Power" });
    expect(control).not.toBeChecked();
    await expectNoViolations(container);

    rerender(<Switch aria-label="Power" defaultChecked />);
    await expectNoViolations(container);
  });

  it("toggles with click and Space", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Power" />);
    const control = screen.getByRole("switch", { name: "Power" });

    await user.click(control);
    expect(control).toBeChecked();

    control.focus();
    await user.keyboard(" ");
    expect(control).not.toBeChecked();
  });

  it("supports uncontrolled defaultChecked", () => {
    render(<Switch aria-label="Power" defaultChecked />);
    expect(screen.getByRole("switch", { name: "Power" })).toBeChecked();
  });

  it("works as a controlled component", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();

    function Harness() {
      const [checked, setChecked] = React.useState(false);
      return (
        <Switch
          aria-label="Power"
          checked={checked}
          onCheckedChange={(next) => {
            onCheckedChange(next);
            setChecked(next);
          }}
        />
      );
    }

    render(<Harness />);
    const control = screen.getByRole("switch", { name: "Power" });

    await user.click(control);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(control).toBeChecked();
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Switch aria-label="Power" disabled onCheckedChange={onCheckedChange} />,
    );

    await user.click(screen.getByRole("switch", { name: "Power" }));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("participates in forms through a hidden input", () => {
    render(
      <form aria-label="settings">
        <Switch aria-label="Power" name="power" value="on" defaultChecked />
      </form>,
    );
    const form = document.querySelector("form");
    if (!form) throw new Error("form not rendered");
    const data = new FormData(form);
    expect(data.get("power")).toBe("on");
  });
});
