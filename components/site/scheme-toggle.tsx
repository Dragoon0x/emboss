"use client";

import { Moon, Sun } from "lucide-react";
import { setScheme, useScheme } from "@/lib/scheme-store";
import { Button } from "@/registry/emboss/ui/button";

/** Flips the color scheme using the library's own Button. */
export function SchemeToggle({ className }: { className?: string }) {
  const scheme = useScheme();

  return (
    <Button
      size="icon"
      aria-label="Toggle color scheme"
      className={className}
      onClick={() => {
        setScheme(scheme === "dark" ? "light" : "dark");
      }}
    >
      <Sun className="dark:hidden" aria-hidden />
      <Moon className="hidden dark:block" aria-hidden />
    </Button>
  );
}
