import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Kbd } from "./kbd";

describe("Kbd", () => {
  it("renders a semantic kbd element", async () => {
    const { container } = render(
      <p>
        Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search.
      </p>,
    );
    const keycap = screen.getByText("K");
    expect(keycap.tagName).toBe("KBD");
    expect(keycap).toHaveAttribute("data-slot", "kbd");
    await expectNoViolations(container);
  });
});
