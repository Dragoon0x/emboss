import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { setReducedMotion } from "@/tests/setup";
import { Button } from "./button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

function renderTooltip() {
  return render(
    <TooltipProvider delay={0}>
      <Tooltip>
        <TooltipTrigger render={<Button>Save</Button>} />
        <TooltipContent>Save the current preset</TooltipContent>
      </Tooltip>
    </TooltipProvider>,
  );
}

const content = () => document.querySelector('[data-slot="tooltip-content"]');

describe("Tooltip", () => {
  it("shows on focus", async () => {
    const user = userEvent.setup();
    renderTooltip();

    expect(content()).toBeNull();
    await user.keyboard("{Tab}");
    expect(screen.getByRole("button", { name: "Save" })).toHaveFocus();
    await waitFor(() => {
      expect(content()).toHaveTextContent("Save the current preset");
    });
  });

  it("hides on Escape", async () => {
    const user = userEvent.setup();
    renderTooltip();

    await user.keyboard("{Tab}");
    await waitFor(() => {
      expect(content()).not.toBeNull();
    });
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(content()).toBeNull();
    });
  });

  it("fully unmounts when dismissed under reduced motion", async () => {
    setReducedMotion(true);
    const user = userEvent.setup();
    renderTooltip();

    await user.keyboard("{Tab}");
    await waitFor(() => {
      expect(content()).not.toBeNull();
    });
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(content()).toBeNull();
    });
  });
});
