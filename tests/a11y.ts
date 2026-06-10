import axe from "axe-core";

/**
 * Runs axe against a rendered container and throws a readable report on any
 * violation. The color-contrast rule is disabled here because jsdom does not
 * lay out or rasterize; real contrast is enforced by the token matrix test
 * and the Playwright a11y suite.
 */
export async function expectNoViolations(container: Element) {
  const results = await axe.run(container, {
    rules: { "color-contrast": { enabled: false } },
  });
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
