/**
 * Behavior tests for the primitive-backed hardware set: progress, stepper,
 * and meter. The knob has its own deeper suite.
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Meter, MeterLabel, MeterValue } from "./meter";
import { Progress, ProgressLabel, ProgressValue } from "./progress";
import { Stepper } from "./stepper";

describe("Progress", () => {
  it("exposes determinate progress", async () => {
    const { container } = render(<Progress value={64} aria-label="Transfer" />);
    const progress = screen.getByRole("progressbar", { name: "Transfer" });
    expect(progress).toHaveAttribute("aria-valuenow", "64");
    await expectNoViolations(container);
  });

  it("renders label and value parts", () => {
    render(
      <Progress value={32}>
        <div className="flex justify-between">
          <ProgressLabel>Bounce</ProgressLabel>
          <ProgressValue />
        </div>
      </Progress>,
    );
    expect(screen.getByText("Bounce")).toBeInTheDocument();
    expect(screen.getByText("32%")).toBeInTheDocument();
  });

  it("supports indeterminate state", () => {
    render(<Progress value={null} aria-label="Working" />);
    const progress = screen.getByRole("progressbar", { name: "Working" });
    expect(progress).not.toHaveAttribute("aria-valuenow");
  });
});

describe("Stepper", () => {
  it("renders an accessible spinbutton with keycap steppers", async () => {
    const { container } = render(
      <Stepper defaultValue={64} min={0} max={127} aria-label="Velocity" />,
    );
    const input = screen.getByRole("textbox", { name: "Velocity" });
    expect(input).toHaveValue("64");
    await expectNoViolations(container);
  });

  it("increments and decrements from the keycaps", async () => {
    const user = userEvent.setup();
    render(<Stepper defaultValue={10} aria-label="Velocity" />);

    await user.click(screen.getByRole("button", { name: "Increase" }));
    expect(screen.getByRole("textbox", { name: "Velocity" })).toHaveValue("11");

    await user.click(screen.getByRole("button", { name: "Decrease" }));
    await user.click(screen.getByRole("button", { name: "Decrease" }));
    expect(screen.getByRole("textbox", { name: "Velocity" })).toHaveValue("9");
  });

  it("steps with arrow keys and clamps to max", async () => {
    const user = userEvent.setup();
    render(<Stepper defaultValue={126} max={127} aria-label="Velocity" />);
    const input = screen.getByRole("textbox", { name: "Velocity" });

    await user.click(input);
    await user.keyboard("{ArrowUp}{ArrowUp}{ArrowUp}");
    expect(input).toHaveValue("127");
  });
});

describe("Meter", () => {
  it("exposes meter semantics with formatted value", async () => {
    const { container } = render(
      <Meter value={64} aria-label="Master level">
        <div className="flex justify-between">
          <MeterLabel>Master</MeterLabel>
          <MeterValue />
        </div>
      </Meter>,
    );
    const meter = screen.getByRole("meter", { name: "Master" });
    expect(meter).toHaveAttribute("aria-valuenow", "64");
    expect(screen.getByText("Master")).toBeInTheDocument();
    await expectNoViolations(container);
  });
});
