import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { SegmentedControl, SegmentedControlItem } from "./segmented-control";

function renderControl(
  props: React.ComponentProps<typeof SegmentedControl> = {},
) {
  return render(
    <SegmentedControl
      aria-label="Channel width"
      defaultValue="stereo"
      {...props}
    >
      <SegmentedControlItem value="mono">Mono</SegmentedControlItem>
      <SegmentedControlItem value="stereo">Stereo</SegmentedControlItem>
      <SegmentedControlItem value="wide">Wide</SegmentedControlItem>
    </SegmentedControl>,
  );
}

describe("SegmentedControl", () => {
  it("renders an accessible radio group with one engaged segment", async () => {
    const { container } = renderControl();
    expect(
      screen.getByRole("radiogroup", { name: "Channel width" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Stereo" })).toBeChecked();
    await expectNoViolations(container);
  });

  it("selects a segment on click", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderControl({ onValueChange });

    await user.click(screen.getByRole("radio", { name: "Wide" }));
    expect(screen.getByRole("radio", { name: "Wide" })).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith("wide");
  });

  it("moves the carriage with arrow keys", async () => {
    const user = userEvent.setup();
    renderControl();

    await user.click(screen.getByRole("radio", { name: "Stereo" }));
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Wide" })).toBeChecked();

    await user.keyboard("{ArrowLeft}");
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("radio", { name: "Mono" })).toBeChecked();
  });

  it("works controlled", async () => {
    const user = userEvent.setup();

    function Harness() {
      const [value, setValue] = React.useState("mono");
      return (
        <SegmentedControl
          aria-label="Channel width"
          value={value}
          onValueChange={setValue}
        >
          <SegmentedControlItem value="mono">Mono</SegmentedControlItem>
          <SegmentedControlItem value="stereo">Stereo</SegmentedControlItem>
        </SegmentedControl>
      );
    }

    render(<Harness />);
    await user.click(screen.getByRole("radio", { name: "Stereo" }));
    expect(screen.getByRole("radio", { name: "Stereo" })).toBeChecked();
  });
});
