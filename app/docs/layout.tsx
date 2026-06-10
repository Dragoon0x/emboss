import { Sidebar } from "@/components/docs/sidebar";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
      <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <aside className="sticky top-14 hidden max-h-[calc(100svh-3.5rem)] overflow-y-auto py-8 pe-2 lg:block">
          <Sidebar />
        </aside>
        <div className="py-8">
          <details className="mb-6 rounded-md bg-surface-1 shadow-flush lg:hidden">
            <summary className="cursor-pointer rounded-md px-4 py-2.5 text-sm font-medium text-ink focus-ring select-none">
              Docs menu
            </summary>
            <div className="border-t border-edge-line p-3">
              <Sidebar />
            </div>
          </details>
          <main id="main">{children}</main>
        </div>
      </div>
    </div>
  );
}
