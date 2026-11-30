---
name: shopify-editions-inspired-ui
description: Redesign web apps with editorial hierarchy inspired by Shopify Editions Fall 2026 and functional UX informed by Polaris. Use for UI audits, implementation and visual QA.
---
# Workflow
1. Inspect existing routes, components, styles, brand and tests. Preserve business logic, APIs, permissions and user data.
2. Read DESIGN.md, COMPONENTS.md, MOTION.md and tokens.json. Treat tokens as proposed defaults, not official Shopify values.
3. Establish screenshot baseline at 390, 768 and 1440 px; inspect the reference live where possible. Do not claim exact visual fidelity without visual comparison.
4. Implement shared primitives first, then one representative page. Keep existing framework and avoid new dependencies unless justified.
5. Extend approved patterns to routes; test navigation, forms, loading, errors, empty states and keyboard access. Run existing lint/build/test commands.
6. Use QA.md before delivery. Report failures, changed files and unresolved issues. Never report deployment without verification.
