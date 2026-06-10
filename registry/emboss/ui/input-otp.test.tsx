import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { InputOtp } from "./input-otp";

describe("InputOtp", () => {
  it("renders an accessible single text field", async () => {
    const { container } = render(
      <InputOtp aria-label="Verification code" length={6} />,
    );
    expect(
      screen.getByRole("textbox", { name: "Verification code" }),
    ).toBeInTheDocument();
    expect(
      container.querySelectorAll('[data-slot="input-otp-cell"]'),
    ).toHaveLength(6);
    await expectNoViolations(container);
  });

  it("distributes typed characters across cells", async () => {
    const user = userEvent.setup();
    const { container } = render(<InputOtp aria-label="Code" length={4} />);
    const input = screen.getByRole("textbox", { name: "Code" });

    await user.type(input, "12");
    const cells = container.querySelectorAll('[data-slot="input-otp-cell"]');
    expect(cells[0]).toHaveTextContent("1");
    expect(cells[1]).toHaveTextContent("2");
    expect(input).toHaveValue("12");
  });

  it("accepts paste and clamps to length", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <InputOtp aria-label="Code" length={4} onValueChange={onValueChange} />,
    );
    const input = screen.getByRole("textbox", { name: "Code" });

    input.focus();
    await user.paste("123456");
    expect(onValueChange).toHaveBeenLastCalledWith("1234");
    expect(input).toHaveValue("1234");
  });

  it("works as a controlled component", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <InputOtp
        aria-label="Code"
        length={4}
        value="99"
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Code" });
    expect(input).toHaveValue("99");

    await user.type(input, "1");
    expect(onValueChange).toHaveBeenCalledWith("991");
    expect(input).toHaveValue("99");
  });

  it("blocks input when disabled", async () => {
    const user = userEvent.setup();
    render(<InputOtp aria-label="Code" disabled />);
    const input = screen.getByRole("textbox", { name: "Code" });

    await user.type(input, "1");
    expect(input).toHaveValue("");
  });
});
