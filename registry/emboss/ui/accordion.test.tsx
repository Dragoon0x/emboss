import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";

function renderAccordion(props: React.ComponentProps<typeof Accordion> = {}) {
  return render(
    <Accordion {...props}>
      <AccordionItem value="power">
        <AccordionTrigger>Power</AccordionTrigger>
        <AccordionContent>Phantom power is per channel.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="routing">
        <AccordionTrigger>Routing</AccordionTrigger>
        <AccordionContent>Buses route post-fader.</AccordionContent>
      </AccordionItem>
    </Accordion>,
  );
}

describe("Accordion", () => {
  it("renders accessible disclosure rows", async () => {
    const { container } = renderAccordion();
    expect(screen.getByRole("button", { name: "Power" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await expectNoViolations(container);
  });

  it("opens and closes a panel on click", async () => {
    const user = userEvent.setup();
    renderAccordion();

    const trigger = screen.getByRole("button", { name: "Power" });
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Phantom power is per channel.")).toBeVisible();

    await user.click(trigger);
    await waitFor(() => {
      expect(trigger).toHaveAttribute("aria-expanded", "false");
    });
  });

  it("allows multiple panels open when configured", async () => {
    const user = userEvent.setup();
    renderAccordion({ multiple: true });

    await user.click(screen.getByRole("button", { name: "Power" }));
    await user.click(screen.getByRole("button", { name: "Routing" }));
    expect(screen.getByRole("button", { name: "Power" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("button", { name: "Routing" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });
});
