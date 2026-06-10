"use client";

import { addDeps, usePm } from "@/lib/pm-store";
import { CopyButton } from "./copy-button";

/** The install-dependencies line of the Manual tab, synced to the pm choice. */
export function DepsCommand({ deps }: { deps: string[] }) {
  const pm = usePm();
  const command = addDeps(pm, deps);
  return (
    <div className="flex items-center justify-between gap-3 rounded-md bg-well py-2 pr-1.5 pl-4 shadow-deboss-1">
      <code className="overflow-x-auto font-mono text-sm whitespace-nowrap text-ink">
        {command}
      </code>
      <CopyButton text={command} label="Copy dependency command" />
    </div>
  );
}
