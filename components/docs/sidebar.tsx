import { categories, docsPages, orderedComponents } from "@/content/manifest";
import { SidebarLink } from "./sidebar-link";

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="tracking-label px-3 pb-1.5 font-mono text-label text-ink-faint uppercase text-engraved">
      {children}
    </p>
  );
}

/** The docs navigation tree, grouped by getting-started then category. */
export function Sidebar() {
  return (
    <nav aria-label="Docs" className="flex flex-col gap-6 text-sm">
      <div>
        <GroupLabel>Getting started</GroupLabel>
        <ul className="flex flex-col gap-0.5">
          {docsPages.map((page) => (
            <li key={page.slug}>
              <SidebarLink href={page.slug ? `/docs/${page.slug}` : "/docs"}>
                {page.title}
              </SidebarLink>
            </li>
          ))}
        </ul>
      </div>
      {categories.map((category) => {
        const entries = orderedComponents.filter(
          (entry) => entry.category === category.id,
        );
        if (entries.length === 0) return null;
        return (
          <div key={category.id}>
            <GroupLabel>{category.label}</GroupLabel>
            <ul className="flex flex-col gap-0.5">
              {entries.map((entry) => (
                <li key={entry.slug}>
                  <SidebarLink href={`/docs/components/${entry.slug}`}>
                    {entry.title}
                    {entry.status === "new" ? (
                      <span className="ms-2 rounded-xs bg-accent-surface px-1 py-0.5 font-mono text-[0.625rem] tracking-wide text-ink uppercase">
                        New
                      </span>
                    ) : null}
                  </SidebarLink>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
