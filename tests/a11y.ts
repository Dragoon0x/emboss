import axe from "axe-core";

/**
 * Runs axe against a rendered container and throws a readable report on any
 * violation.
 *
 * - color-contrast is disabled: jsdom doesn't rasterize; real contrast is
 *   enforced by the token matrix test and the Playwright a11y suite.
 * - region is disabled: component tests aren't full pages with landmarks.
 * - Base UI's focus-guard sentinels are excluded: they are inert library
 *   internals that axe misreads outside a real browser.
 */
export async function expectNoViolations(container: Element) {
  const results = await axe.run(
    {
      include: [container],
      exclude: ["[data-base-ui-focus-guard]"],
    },
    {
      rules: {
        "color-contrast": { enabled: false },
        region: { enabled: false },
      },
    },
  );
  if (results.violations.length > 0) {
    const report = results.violations
      .map(
        (violation) =>
          `${violation.id}: ${violation.help}\n${violation.nodes
            .map((node) => `    ${node.target.join(" ")}`)
            .join("\n")}`,
      )
      .join("\n  ");
    throw new Error(`axe violations:\n  ${report}`);
  }
}
