# Changelog

All notable changes to the registry are documented here. Consumers vendor
component source, so upgrading is always opt-in: preview with
`npx shadcn@latest add @emboss/<name> --diff`, apply with `--overwrite`.

## 1.0.0 — 2026-06-11

### Added

- The token system: a light-vector-derived elevation scale (deboss, flush,
  emboss, float), oklch surfaces and ink locked by automated WCAG checks,
  machined radii, and spring-matched `linear()` easings.
- 35 components across actions, forms, hardware, display, navigation,
  overlay, and AI categories — including the rotary knob, stepper, meter,
  segmented control, and streaming-text primitives.
- Shared infrastructure items: `tokens`, `style`, `utils`, `springs`,
  `use-press`, and `use-light-source`.
- The documentation site with live demos, full API tables, keyboard maps,
  and complete source on every component page.
- Agent surface: registry index for MCP consumption, `llms.txt`, and
  `llms-full.txt`.
