/**
 * Generates CSS `linear()` easing stops from the spring constants in
 * registry/emboss/lib/springs.ts and writes them into the easing sentinel
 * block of app/globals.css, so CSS transitions and JS springs share one
 * physical model. Run with --check to verify the block is in sync.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { springs } from "../registry/emboss/lib/springs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CSS_PATH = path.join(ROOT, "app", "globals.css");
const START = "/* @emboss-easings:start */";
const END = "/* @emboss-easings:end */";
const GENERATED = ["release", "settle", "float"] as const;
const SETTLE_TOLERANCE = 0.001;
const STOPS = 24;

interface SpringDef {
  stiffness: number;
  damping: number;
  mass: number;
}

function solveUnitStep({ stiffness: k, damping: c, mass: m }: SpringDef) {
  const w0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    return (t: number) =>
      1 -
      Math.exp(-zeta * w0 * t) *
        (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
  }
  if (zeta === 1) {
    return (t: number) => 1 - (1 + w0 * t) * Math.exp(-w0 * t);
  }
  const s = Math.sqrt(zeta * zeta - 1);
  const r1 = -w0 * (zeta - s);
  const r2 = -w0 * (zeta + s);
  return (t: number) =>
    1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
}

function settleTime(x: (t: number) => number): number {
  const horizon = 3;
  const dt = 0.001;
  let last = 0;
  for (let t = 0; t <= horizon; t += dt) {
    if (Math.abs(x(t) - 1) > SETTLE_TOLERANCE) last = t;
  }
  return last + dt;
}

function toLinear(x: (t: number) => number, duration: number): string {
  const values: string[] = [];
  for (let i = 0; i < STOPS; i += 1) {
    const t = (i / (STOPS - 1)) * duration;
    const v = i === STOPS - 1 ? 1 : x(t);
    values.push(Number(v.toFixed(4)).toString());
  }
  return `linear(${values.join(", ")})`;
}

function buildBlock(): string {
  const lines: string[] = [];
  for (const name of GENERATED) {
    const spring = springs[name];
    const x = solveUnitStep(spring);
    const duration = settleTime(x);
    lines.push(`  --ease-${name}: ${toLinear(x, duration)};`);
    lines.push(`  --duration-${name}: ${Math.round(duration * 1000)}ms;`);
  }
  return lines.join("\n");
}

function main() {
  const css = readFileSync(CSS_PATH, "utf8");
  const startIndex = css.indexOf(START);
  const endIndex = css.indexOf(END);
  if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
    throw new Error(`Easing sentinels not found in ${CSS_PATH}`);
  }
  const current = css.slice(startIndex + START.length, endIndex);
  const generated = `\n${buildBlock()}\n  `;
  // Comparison ignores all whitespace so prettier may re-wrap the block.
  const normalize = (value: string) => value.replace(/\s+/g, "");

  if (process.argv.includes("--check")) {
    if (normalize(current) !== normalize(generated)) {
      console.error(
        "Easings in app/globals.css are out of sync with registry/emboss/lib/springs.ts. Run `pnpm easings:sync`.",
      );
      process.exit(1);
    }
    console.log("Easings are in sync.");
    return;
  }

  const next =
    css.slice(0, startIndex + START.length) + generated + css.slice(endIndex);
  writeFileSync(CSS_PATH, next);
  console.log("Wrote spring easings to app/globals.css.");
}

main();
