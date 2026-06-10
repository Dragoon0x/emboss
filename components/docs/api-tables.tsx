import type { ApiSection, KeyBinding } from "@/content/types";
import { Kbd } from "@/registry/emboss/ui/kbd";

function DocsTable({
  head,
  children,
}: {
  head: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-x-auto rounded-md bg-surface-1 shadow-flush">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-edge-line">
            {head.map((label) => (
              <th
                key={label}
                scope="col"
                className="tracking-label px-4 py-2.5 text-left font-mono text-label text-ink-faint uppercase text-engraved"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-edge-line">{children}</tbody>
      </table>
    </div>
  );
}

export function ApiSectionTable({ section }: { section: ApiSection }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-mono text-sm font-semibold text-ink">
        {section.component}
      </h3>
      {section.description ? (
        <p className="text-sm text-ink-muted">{section.description}</p>
      ) : null}
      {section.props.length > 0 ? (
        <DocsTable head={["Prop", "Type", "Default", "Description"]}>
          {section.props.map((prop) => (
            <tr key={prop.name} className="align-top">
              <td className="px-4 py-2.5 font-mono text-[0.8125rem] whitespace-nowrap text-ink">
                {prop.name}
                {prop.required ? (
                  <span className="text-danger" aria-hidden>
                    {" "}
                    *
                  </span>
                ) : null}
              </td>
              <td className="px-4 py-2.5 font-mono text-[0.8125rem] text-ink-muted">
                {prop.type}
              </td>
              <td className="px-4 py-2.5 font-mono text-[0.8125rem] whitespace-nowrap text-ink-faint">
                {prop.default ?? "—"}
              </td>
              <td className="min-w-56 px-4 py-2.5 text-ink-muted">
                {prop.description}
              </td>
            </tr>
          ))}
        </DocsTable>
      ) : null}
      {section.dataAttributes?.length ? (
        <DocsTable head={["Data attribute", "Description"]}>
          {section.dataAttributes.map((attr) => (
            <tr key={attr.attribute} className="align-top">
              <td className="px-4 py-2.5 font-mono text-[0.8125rem] whitespace-nowrap text-ink">
                {attr.attribute}
              </td>
              <td className="px-4 py-2.5 text-ink-muted">{attr.description}</td>
            </tr>
          ))}
        </DocsTable>
      ) : null}
    </div>
  );
}

export function KeyboardTable({ bindings }: { bindings: KeyBinding[] }) {
  return (
    <DocsTable head={["Keys", "Action"]}>
      {bindings.map((binding) => (
        <tr key={binding.keys.join("+")} className="align-top">
          <td className="px-4 py-2.5 whitespace-nowrap">
            <span className="inline-flex items-center gap-1">
              {binding.keys.map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </span>
          </td>
          <td className="px-4 py-2.5 text-ink-muted">{binding.description}</td>
        </tr>
      ))}
    </DocsTable>
  );
}
