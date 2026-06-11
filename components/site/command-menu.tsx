"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import { categories, components, docsPages } from "@/content/manifest";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/emboss/ui/command";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/registry/emboss/ui/dialog";
import { Kbd } from "@/registry/emboss/ui/kbd";

const categoryLabel = new Map(categories.map((c) => [c.id, c.label]));

/**
 * The site-wide ⌘K search, built from the library's own Command and Dialog.
 * The index is the content manifest itself — no service, no fetch.
 */
export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isShortcut =
        (event.key === "k" && (event.metaKey || event.ctrlKey)) ||
        (event.key === "/" &&
          !(
            document.activeElement instanceof HTMLInputElement ||
            document.activeElement instanceof HTMLTextAreaElement
          ));
      if (!isShortcut) return;
      event.preventDefault();
      setOpen((current) => !current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href as Parameters<typeof router.push>[0]);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
        }}
        className="hidden h-8 cursor-pointer items-center gap-2 rounded-md bg-well py-1 ps-2.5 pe-1.5 text-sm text-ink-faint shadow-deboss-1 focus-ring transition-colors hover:text-ink sm:inline-flex"
      >
        <Search className="size-3.5" aria-hidden />
        Search
        <span className="inline-flex gap-0.5">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </span>
      </button>
      <button
        type="button"
        aria-label="Search"
        onClick={() => {
          setOpen(true);
        }}
        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-ink-muted focus-ring transition-colors hover:text-ink sm:hidden"
      >
        <Search className="size-4" aria-hidden />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="top-[18%] w-full max-w-lg translate-y-0 p-0"
        >
          <DialogTitle className="sr-only">Search the docs</DialogTitle>
          <Command className="bg-transparent">
            <CommandInput
              placeholder="Search components and pages…"
              aria-label="Search components and pages"
            />
            <CommandList>
              <CommandEmpty>Nothing on the bench matches.</CommandEmpty>
              <CommandGroup heading="Components">
                {components.map((entry) => (
                  <CommandItem
                    key={entry.slug}
                    value={entry.title}
                    keywords={[...(entry.keywords ?? []), entry.category]}
                    onSelect={() => {
                      go(`/docs/components/${entry.slug}`);
                    }}
                  >
                    {entry.title}
                    <span className="tracking-label ms-auto font-mono text-label text-ink-faint uppercase">
                      {categoryLabel.get(entry.category)}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Guides">
                {docsPages.map((page) => (
                  <CommandItem
                    key={page.slug || "intro"}
                    value={page.title}
                    keywords={["docs", "guide"]}
                    onSelect={() => {
                      go(page.slug ? `/docs/${page.slug}` : "/docs");
                    }}
                  >
                    {page.title}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
