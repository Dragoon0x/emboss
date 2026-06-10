"use client";

import { dlx, PACKAGE_MANAGERS, setPm, usePm } from "@/lib/pm-store";
import { cn } from "@/lib/utils";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/emboss/ui/tabs";
import { CopyButton } from "./copy-button";

function PmSwitch() {
  const pm = usePm();
  return (
    <div
      role="group"
      aria-label="Package manager"
      className="flex items-center gap-1"
    >
      {PACKAGE_MANAGERS.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={pm === option}
          onClick={() => {
            setPm(option);
          }}
          className={cn(
            "cursor-pointer rounded-xs px-2 py-1 font-mono text-xs focus-ring transition-[box-shadow,background-color,color]",
            pm === option
              ? "bg-well text-ink shadow-deboss-1"
              : "text-ink-faint hover:text-ink",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

/** A command well whose package manager tracks the site-wide selection. */
export function CommandWell({ command }: { command: string }) {
  const pm = usePm();
  const full = `${dlx(pm)} ${command}`;
  return (
    <div className="flex flex-col gap-2">
      <PmSwitch />
      <div className="flex items-center justify-between gap-3 rounded-md bg-well py-2 pr-1.5 pl-4 shadow-deboss-1">
        <code className="overflow-x-auto font-mono text-sm whitespace-nowrap text-ink">
          {full}
        </code>
        <CopyButton text={full} label="Copy install command" />
      </div>
    </div>
  );
}

/** CLI and manual installation, tabbed. The manual panel is provided by the page. */
export function InstallBlock({
  slug,
  manual,
}: {
  slug: string;
  manual: React.ReactNode;
}) {
  return (
    <Tabs defaultValue="cli">
      <TabsList>
        <TabsTrigger value="cli">CLI</TabsTrigger>
        <TabsTrigger value="manual">Manual</TabsTrigger>
      </TabsList>
      <TabsContent value="cli">
        <CommandWell command={`shadcn@latest add @emboss/${slug}`} />
      </TabsContent>
      <TabsContent value="manual" className="flex flex-col gap-4">
        {manual}
      </TabsContent>
    </Tabs>
  );
}
