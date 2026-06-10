import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Input } from "./input";

describe("Input", () => {
  it("renders an accessible labelled input", async () => {
    const { container } = render(
      <div>
        <label htmlFor="serial">Serial number</label>
        <Input id="serial" />
      </div>,
    );
    expect(screen.getByLabelText("Serial number")).toBeInTheDocument();
    await expectNoViolations(container);
  });

  it("accepts typed text when uncontrolled", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Serial" defaultValue="EM-" />);
    const input = screen.getByRole("textbox", { name: "Serial" });

    await user.type(input, "100");
    expect(input).toHaveValue("EM-100");
  });

  it("works as a controlled component", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    function Harness() {
      const [value, setValue] = React.useState("");
      return (
        <Input
          aria-label="Serial"
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            setValue(event.target.value.toUpperCase());
          }}
        />
      );
    }

    render(<Harness />);
    const input = screen.getByRole("textbox", { name: "Serial" });

    await user.type(input, "em");
    expect(onChange).toHaveBeenLastCalledWith("Em");
    expect(input).toHaveValue("EM");
  });

  it("blocks typing when disabled", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Serial" disabled defaultValue="EM" />);
    const input = screen.getByRole("textbox", { name: "Serial" });

    await user.type(input, "X");
    expect(input).toHaveValue("EM");
    expect(input).toBeDisabled();
  });

  it("exposes the invalid state to assistive tech", () => {
    render(<Input aria-label="Serial" aria-invalid />);
    expect(screen.getByRole("textbox", { name: "Serial" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });
});
