import type { Metadata } from "next";
import Link from "next/link";
import { NotFoundKeycap } from "@/components/site/not-found-keycap";
import { buttonVariants } from "@/registry/emboss/ui/button";

export const metadata: Metadata = {
  title: "Not found",
  description: "This page was never machined.",
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-6 py-24 text-center"
    >
      <NotFoundKeycap />
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          This page was never machined.
        </h1>
        <p className="text-ink-muted">
          The blank you&apos;re looking for isn&apos;t on the bench.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={buttonVariants({ variant: "accent" })}>
          Back to the bench
        </Link>
        <Link href="/docs" className={buttonVariants()}>
          Open the docs
        </Link>
      </div>
    </main>
  );
}
