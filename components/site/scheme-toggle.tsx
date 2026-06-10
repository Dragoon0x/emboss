"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/** Temporary scheme toggle for the lab; replaced by the library Switch later. */
export function SchemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle color scheme"
      onClick={() => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      }}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-md bg-surface-2 text-ink shadow-emboss-1 focus-ring transition-shadow hover:shadow-emboss-2 active:shadow-flush",
        className,
      )}
    >
      <Sun className="size-4 dark:hidden" aria-hidden />
      <Moon className="hidden size-4 dark:block" aria-hidden />
    </button>
  );
}
