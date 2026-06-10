import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Button } from "./button";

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

  it("tracks physical press state through data-pressed", () => {
    render(<Button>Press</Button>);
    const button = screen.getByRole("button", { name: "Press" });

    expect(button).not.toHaveAttribute("data-pressed");
    fireEvent.pointerDown(button, { button: 0 });
    expect(button).toHaveAttribute("data-pressed");
    fireEvent.pointerUp(button, { button: 0 });
    expect(button).not.toHaveAttribute("data-pressed");
  });

  it("releases the press when the pointer is cancelled", () => {
    render(<Button>Press</Button>);
    const button = screen.getByRole("button", { name: "Press" });

    fireEvent.pointerDown(button, { button: 0 });
    expect(button).toHaveAttribute("data-pressed");
    fireEvent.pointerCancel(window);
    expect(button).not.toHaveAttribute("data-pressed");
  });

  it("holds the press during Space and releases on key up", () => {
    render(<Button>Hold</Button>);
    const button = screen.getByRole("button", { name: "Hold" });

    button.focus();
    fireEvent.keyDown(button, { key: " " });
    expect(button).toHaveAttribute("data-pressed");
    fireEvent.keyUp(button, { key: " " });
    expect(button).not.toHaveAttribute("data-pressed");
  });

  it("composes onto another element via render", () => {
    render(<Button render={<a href="/docs">Docs</a>} />);
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link).toHaveAttribute("href", "/docs");
    expect(link).toHaveAttribute("data-slot", "button");
  });
});
