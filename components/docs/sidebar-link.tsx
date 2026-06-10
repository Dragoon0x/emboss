"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** A sidebar entry; the current page sits pressed into the rail. */
export function SidebarLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href as Route}
      aria-current={active ? "page" : undefined}
      className={cn(
        "block rounded-sm px-3 py-1.5 text-sm focus-ring transition-[box-shadow,background-color,color]",
        active
          ? "bg-well font-medium text-ink shadow-deboss-1"
          : "text-ink-muted hover:bg-surface-1 hover:text-ink",
      )}
    >
      {children}
    </Link>
  );
}
