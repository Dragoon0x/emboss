import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Slider } from "./slider";

describe("Slider", () => {
  it("renders an accessible slider with value semantics", async () => {
    const { container } = render(
      <Slider aria-label="Gain" defaultValue={-12} min={-60} max={6} />,
    );
    const slider = screen.getByRole("slider", { name: "Gain" });
    expect(slider).toHaveAttribute("aria-valuenow", "-12");
    // The thumb wraps a native range input; min/max are native semantics.
    expect(slider).toHaveAttribute("min", "-60");
    expect(slider).toHaveAttribute("max", "6");
    await expectNoViolations(container);
  });

  it("steps with arrow keys, Home, and End", async () => {
    const user = userEvent.setup();
    render(<Slider aria-label="Gain" defaultValue={50} min={0} max={100} />);
    const slider = screen.getByRole("slider", { name: "Gain" });

    slider.focus();
    await user.keyboard("{ArrowRight}");
    expect(slider).toHaveAttribute("aria-valuenow", "51");

    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(slider).toHaveAttribute("aria-valuenow", "49");

    await user.keyboard("{End}");
    expect(slider).toHaveAttribute("aria-valuenow", "100");

    await user.keyboard("{Home}");
    expect(slider).toHaveAttribute("aria-valuenow", "0");
  });

  it("reports changes through onValueChange", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Slider
        aria-label="Gain"
        defaultValue={10}
        min={0}
        max={100}
        onValueChange={onValueChange}
      />,
    );

    screen.getByRole("slider", { name: "Gain" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenCalledWith(11, expect.anything());
  });

  it("respects the step option", async () => {
    const user = userEvent.setup();
    render(
      <Slider
        aria-label="Gain"
        defaultValue={50}
        min={0}
        max={100}
        step={10}
      />,
    );
    const slider = screen.getByRole("slider", { name: "Gain" });

    slider.focus();
    await user.keyboard("{ArrowRight}");
    expect(slider).toHaveAttribute("aria-valuenow", "60");
  });
});
