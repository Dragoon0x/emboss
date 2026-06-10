import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

describe("Card", () => {
  it("renders all parts with their slots", async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Output level</CardTitle>
          <CardDescription>Master bus, post-fader.</CardDescription>
        </CardHeader>
        <CardContent>Content</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );

    expect(screen.getByText("Output level")).toBeInTheDocument();
    expect(screen.getByText("Master bus, post-fader.")).toBeInTheDocument();
    for (const slot of [
      "card",
      "card-header",
      "card-title",
      "card-description",
      "card-content",
      "card-footer",
    ]) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).not.toBeNull();
    }
    await expectNoViolations(container);
  });

  it("supports the three seating variants", () => {
    for (const variant of ["raised", "flush", "well"] as const) {
      const { unmount, container } = render(
        <Card variant={variant}>Body</Card>,
      );
      expect(container.querySelector('[data-slot="card"]')).not.toBeNull();
      unmount();
    }
  });
});
