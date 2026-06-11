/**
 * The structural guarantee against the low-contrast failure mode of
 * depth-heavy design: every text and UI color pair in both schemes is
 * asserted against WCAG thresholds. Lightness values in the token file
 * are whatever passes here — this test is the palette's source of truth.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { wcagContrast } from "culori";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  path.join(__dirname, "..", "app", "globals.css"),
  "utf8",
);

function parseScope(selector: string): Map<string, string> {
  const pattern = new RegExp(
    `${selector.replace(".", "\\.")}\\s*\\{([^}]*)\\}`,
  );
  const match = pattern.exec(css);
  if (!match?.[1]) throw new Error(`Scope ${selector} not found`);
  const vars = new Map<string, string>();
  for (const declaration of match[1].matchAll(/(--[\w-]+):\s*([^;]+);/g)) {
    const name = declaration[1];
    const value = declaration[2];
    if (name && value) vars.set(name, value.trim());
  }
  return vars;
}

const lightVars = parseScope(":root");
const darkVars = new Map([...lightVars, ...parseScope(".dark")]);

function resolveColor(vars: Map<string, string>, name: string): string {
  const raw = vars.get(name);
  if (!raw) throw new Error(`Token ${name} not found`);
  const value = raw.replace(/var\((--[\w-]+)\)/g, (_, ref: string) => {
    const substituted = vars.get(ref);
    if (!substituted)
      throw new Error(`Token ${ref} (used by ${name}) not found`);
    return substituted;
  });
  if (!value.startsWith("oklch(")) {
    throw new Error(`Token ${name} is not a plain oklch color: ${value}`);
  }
  return value;
}

const SURFACES = [
  "--surface-0",
  "--surface-1",
  "--surface-2",
  "--surface-3",
  "--well-bg",
  "--well-deep-bg",
] as const;

const TEXT_ON_SURFACES = [
  { token: "--ink", min: 7 },
  { token: "--ink-muted", min: 4.5 },
  { token: "--ink-faint", min: 4.5 },
  { token: "--accent-ink", min: 4.5 },
] as const;

const FG_ON_BASE = [
  ["--accent-fg", "--accent"],
  ["--accent-fg", "--accent-deep"],
  ["--positive-fg", "--positive"],
  ["--warning-fg", "--warning"],
  ["--danger-fg", "--danger"],
  ["--info-fg", "--info"],
] as const;

const INK_ON_TINTS = [
  "--accent-surface",
  "--positive-surface",
  "--warning-surface",
  "--danger-surface",
  "--info-surface",
] as const;

const NON_TEXT = [
  { token: "--edge-strong", against: SURFACES, min: 3 },
  {
    token: "--focus",
    against: ["--surface-0", "--surface-1", "--surface-2", "--surface-3"],
    min: 3,
  },
] as const;

describe.each([
  ["light", lightVars],
  ["dark", darkVars],
] as const)("%s scheme", (_scheme, vars) => {
  const contrast = (fg: string, bg: string) =>
    wcagContrast(resolveColor(vars, fg), resolveColor(vars, bg));

  describe.each(TEXT_ON_SURFACES)(
    "$token on every surface",
    ({ token, min }) => {
      it.each(SURFACES)(`is ≥ ${min}:1 on %s`, (surface) => {
        expect(contrast(token, surface)).toBeGreaterThanOrEqual(min);
      });
    },
  );

  it.each(FG_ON_BASE)("%s on %s is ≥ 4.5:1", (fg, base) => {
    expect(contrast(fg, base)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(INK_ON_TINTS)("--ink on %s is ≥ 4.5:1", (tint) => {
    expect(contrast("--ink", tint)).toBeGreaterThanOrEqual(4.5);
  });

  describe.each(NON_TEXT)(
    "$token against surfaces",
    ({ token, against, min }) => {
      it.each(against)(`is ≥ ${min}:1 vs %s`, (surface) => {
        expect(contrast(token, surface)).toBeGreaterThanOrEqual(min);
      });
    },
  );

  it("--ink-inverse on --ink is ≥ 4.5:1", () => {
    expect(contrast("--ink-inverse", "--ink")).toBeGreaterThanOrEqual(4.5);
  });
});
