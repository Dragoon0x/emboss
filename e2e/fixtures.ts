/**
 * Every test run through this fixture fails on any console error or warning,
 * any uncaught page error, and any failed same-origin request — the
 * operational form of the zero-console-error guarantee. A test that
 * intentionally triggers a problem (e.g. visiting a missing page) declares
 * it with an `allow-problem` annotation whose description is a regex.
 */
import { expect, test as base } from "@playwright/test";

export const test = base.extend({
  page: async ({ page }, provide, testInfo) => {
    const problems: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error" || message.type() === "warning") {
        problems.push(`console.${message.type()}: ${message.text()}`);
      }
    });
    page.on("pageerror", (error) => {
      problems.push(`pageerror: ${error.message}`);
    });
    page.on("response", (response) => {
      const sameOrigin = response.url().startsWith("http://localhost");
      if (sameOrigin && response.status() >= 400) {
        problems.push(`http ${response.status()}: ${response.url()}`);
      }
    });

    await provide(page);

    const allowed = testInfo.annotations
      .filter((annotation) => annotation.type === "allow-problem")
      .map((annotation) => new RegExp(annotation.description ?? "$^"));
    const unexpected = problems.filter(
      (problem) => !allowed.some((pattern) => pattern.test(problem)),
    );
    expect(unexpected, unexpected.join("\n")).toEqual([]);
  },
});

export { expect };
