import Link from "next/link";
import { CopyButton } from "@/components/docs/copy-button";
import { Keycap } from "@/components/site/keycap";
import { Customizer } from "@/components/site/sections/customizer";
import { Faq } from "@/components/site/sections/faq";
import { Gallery } from "@/components/site/sections/gallery";
import { GrammarStrip } from "@/components/site/sections/grammar";
import { InstallSection } from "@/components/site/sections/install";
import { LightPlayground } from "@/components/site/sections/light-playground";
import { components } from "@/content/manifest";
import { buttonVariants } from "@/registry/emboss/ui/button";

const INSTALL_COMMAND = "npx shadcn@latest add @emboss/button";

function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pt-24"
    >
      <div className="flex flex-col items-start gap-5">
        <p className="tracking-label font-mono text-label text-ink-muted uppercase text-engraved">
          A tactile React component library
        </p>
        <h1
          id="hero-heading"
          className="text-5xl font-semibold tracking-tight text-balance text-ink sm:text-6xl"
        >
          State is depth.
        </h1>
        <p className="max-w-lg text-lg text-pretty text-ink-muted">
          Pressed things depress. Active things rise. Inputs are recessed wells
          — and every shadow on this page is cast by one movable light.{" "}
          {components.length} components, machined for the web, installed
          straight into your codebase.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#gallery"
            className={buttonVariants({ size: "lg", variant: "accent" })}
          >
            Browse components
          </a>
          <Link href="/docs" className={buttonVariants({ size: "lg" })}>
            Read the docs
          </Link>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-well py-1.5 ps-4 pe-1.5 shadow-deboss-1">
          <code className="overflow-x-auto font-mono text-sm whitespace-nowrap text-ink-muted">
            {INSTALL_COMMAND}
          </code>
          <CopyButton text={INSTALL_COMMAND} label="Copy install command" />
        </div>
      </div>
      <div className="flex justify-center lg:justify-end lg:pe-10">
        <Keycap />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main" className="flex flex-col">
      <Hero />
      <GrammarStrip />
      <LightPlayground />
      <Gallery />
      <Customizer />
      <InstallSection />
      <Faq />
    </main>
  );
}
