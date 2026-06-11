import { fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Knob } from "./knob";

describe("Knob", () => {
  it("renders an accessible slider", async () => {
    const { container } = render(
      <Knob aria-label="Filter cutoff" defaultValue={64} min={0} max={127} />,
    );
    const knob = screen.getByRole("slider", { name: "Filter cutoff" });
    expect(knob).toHaveAttribute("aria-valuemin", "0");
    expect(knob).toHaveAttribute("aria-valuemax", "127");
    expect(knob).toHaveAttribute("aria-valuenow", "64");
    await expectNoViolations(container);
  });

  it("walks the full keyboard map", () => {
    const onValueChange = vi.fn();
    render(
      <Knob
        aria-label="Cutoff"
        defaultValue={50}
        onValueChange={onValueChange}
      />,
    );
    const knob = screen.getByRole("slider", { name: "Cutoff" });
    knob.focus();

    fireEvent.keyDown(knob, { key: "ArrowUp" });
    expect(knob).toHaveAttribute("aria-valuenow", "51");

    fireEvent.keyDown(knob, { key: "ArrowDown" });
    fireEvent.keyDown(knob, { key: "ArrowDown" });
    expect(knob).toHaveAttribute("aria-valuenow", "49");

    fireEvent.keyDown(knob, { key: "ArrowUp", shiftKey: true });
    expect(knob).toHaveAttribute("aria-valuenow", "59");

    fireEvent.keyDown(knob, { key: "PageDown" });
    expect(knob).toHaveAttribute("aria-valuenow", "49");

    fireEvent.keyDown(knob, { key: "End" });
    expect(knob).toHaveAttribute("aria-valuenow", "100");

    fireEvent.keyDown(knob, { key: "Home" });
    expect(knob).toHaveAttribute("aria-valuenow", "0");

    expect(onValueChange).toHaveBeenLastCalledWith(0);
  });

  it("clamps at the ends of the range", () => {
    render(<Knob aria-label="Cutoff" defaultValue={100} />);
    const knob = screen.getByRole("slider", { name: "Cutoff" });

    fireEvent.keyDown(knob, { key: "ArrowUp" });
    expect(knob).toHaveAttribute("aria-valuenow", "100");
  });

  it("changes value with a vertical drag", () => {
    render(<Knob aria-label="Cutoff" defaultValue={50} />);
    const knob = screen.getByRole("slider", { name: "Cutoff" });

    fireEvent.pointerDown(knob, { button: 0, clientY: 200, pointerId: 1 });
    // Dragging up by 100px over a 200px range raises the value by half span.
    fireEvent.pointerMove(knob, { clientY: 100, pointerId: 1 });
    expect(knob).toHaveAttribute("aria-valuenow", "100");

    fireEvent.pointerMove(knob, { clientY: 300, pointerId: 1 });
    expect(knob).toHaveAttribute("aria-valuenow", "0");
    fireEvent.pointerUp(knob, { pointerId: 1 });
  });

  it("supports controlled usage", () => {
    const onValueChange = vi.fn();

    function Harness() {
      const [value, setValue] = React.useState(10);
      return (
        <Knob
          aria-label="Cutoff"
          value={value}
          onValueChange={(next) => {
            onValueChange(next);
            setValue(next);
          }}
        />
      );
    }

    render(<Harness />);
    const knob = screen.getByRole("slider", { name: "Cutoff" });
    fireEvent.keyDown(knob, { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenCalledWith(11);
    expect(knob).toHaveAttribute("aria-valuenow", "11");
  });

  it("announces formatted values and respects disabled", () => {
    render(
      <Knob
        aria-label="Cutoff"
        defaultValue={20}
        disabled
        getValueText={(v) => `${v} Hz`}
      />,
    );
    const knob = screen.getByRole("slider", { name: "Cutoff" });
    expect(knob).toHaveAttribute("aria-valuetext", "20 Hz");
    expect(knob).toHaveAttribute("aria-disabled", "true");

    fireEvent.keyDown(knob, { key: "ArrowUp" });
    expect(knob).toHaveAttribute("aria-valuenow", "20");
  });
});
