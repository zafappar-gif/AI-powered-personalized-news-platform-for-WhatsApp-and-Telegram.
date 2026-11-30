# Components
- App shell: semantic header, main, nav; stable route links, current page indicator, skip link; mobile menu with keyboard/focus support.
- Editorial hero: one h1, concise copy, one primary action and optional secondary action; media must not block interaction.
- Chapter index: numbered anchors, active section, sticky only when useful; account for header height.
- Feature block: media and copy aligned to grid; alternate composition without changing reading order.
- Metric strip: real sourced data only; no invented metrics.
- Catalog: filter controls, sort, product cards with real title/image/price; loading, error, empty and pagination states.
- Forms: explicit labels, inline errors, pending state, success confirmation; preserve entered values on errors.
- Dialogs: focus trap, Escape, return focus; avoid destructive default action.
- Operational tables: headings, sorting only where supported, accessible horizontal overflow on mobile.
For embedded Shopify admin apps use stable Polaris web components and App Bridge in accordance with official documentation. For standalone apps use existing native/framework components; Polaris is a UX reference, not mandatory.
