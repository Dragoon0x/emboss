import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { toast, Toaster } from "./toast";

describe("Toast", () => {
  it("renders an added toast with title and description", async () => {
    render(<Toaster />);

    act(() => {
      toast.add({ title: "Preset written", description: "Slot A updated." });
    });

    expect(await screen.findByText("Preset written")).toBeInTheDocument();
    expect(screen.getByText("Slot A updated.")).toBeInTheDocument();
  });

  it("dismisses through the close button", async () => {
    const user = userEvent.setup();
    render(<Toaster />);

    act(() => {
      toast.add({ title: "Routine notice" });
    });
    await screen.findByText("Routine notice");

    const close = document.querySelector('[data-slot="toast-close"]');
    if (!close) throw new Error("close button not rendered");
    expect(close).toHaveAttribute("aria-label", "Dismiss notification");
    await user.click(close);
    await waitFor(() => {
      expect(screen.queryByText("Routine notice")).not.toBeInTheDocument();
    });
  });

  it("closes imperatively by id", async () => {
    render(<Toaster />);

    let id = "";
    act(() => {
      id = toast.add({ title: "Hold on" });
    });
    await screen.findByText("Hold on");

    act(() => {
      toast.close(id);
    });
    await waitFor(() => {
      expect(screen.queryByText("Hold on")).not.toBeInTheDocument();
    });
  });
});
