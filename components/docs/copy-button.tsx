"use client";

import { Check, Copy } from "lucide-react";
import * as React from "react";
import { Button } from "@/registry/emboss/ui/button";

/** Copies text to the clipboard with visible and announced feedback. */
export function CopyButton({
  text,
  label = "Copy to clipboard",
}: {
  text: string;
  label?: string;
}) {
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1600);
    } catch {
      // Clipboard may be unavailable; the button simply stays quiet.
    }
  };

  return (
    <>
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label={label}
        onClick={() => {
          void copy();
        }}
      >
        {copied ? <Check className="text-positive" /> : <Copy />}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </>
  );
}
