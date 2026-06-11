import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Button, buttonVariants } from "./button";

describe("Button", () => {
  it("renders an accessible button", async () => {
    const { container } = render(<Button>Engage</Button>);
    expect(screen.getByRole("button", { name: "Engage" })).toBeInTheDocument();
    await expectNoViolations(container);
  });

  it("fires onClick on click and keyboard activation", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    const button = screen.getByRole("button", { name: "Go" });

    await user.click(button);
    button.focus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");

    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("does not fire when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Locked
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Locked" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders as a real button element for native press behavior", () => {
    render(<Button>Press</Button>);
    const button = screen.getByRole("button", { name: "Press" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("type", "button");
  });

  it("dresses a link in button clothes via buttonVariants", () => {
    render(
      <a href="/docs" className={buttonVariants({ variant: "accent" })}>
        Docs
      </a>,
    );
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute(
      "href",
      "/docs",
    );
  });

  it("swaps the rendered element while keeping button semantics", () => {
    render(<Button render={<button type="submit" />}>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveAttribute("data-slot", "button");
  });
});
