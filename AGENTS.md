# Project instructions — Întâmpinarea Domnului, Oradea

Build and maintain the Romanian-language website of the newly founded Orthodox parish, whose church building is at the planning/preparation stage. Read `DESIGN_SYSTEM.md`, `PROJECT_SPEC.md`, `CONTENT_RO.md` and `LAUNCH_CHECKLIST.md` before implementing. `START_HERE.md` contains the initial task. These files are the source of truth; distinguish approved palette and user requirements from proposed copy and optional details.

- Use Next.js App Router, TypeScript strict, Tailwind CSS, CSS variables, next/font, next/image, Lucide React, accessible Radix Dialog (or equivalent), deployment-ready for Vercel. Use compatible stable versions, no CMS, payment processor or unnecessary dependencies. Neon Postgres (via `pg`) is approved for form 230 and pomelnice only.
- Build the site, not another specification. Inspect the folder before scaffolding; preserve provided files and any existing work. Do not overwrite assets. Use npm or existing package manager. Run lint, type-check and production build; review mobile and desktop if browser available. Report results and limitations honestly.
- Preserve Divine Light 2.0 palette exactly. Avoid SaaS aesthetics, saturated colors, ornate gradients, generic church templates. Use Romanian diacritics.
- Use supplied church concept image; clearly mark as AI-generated conceptual illustration, not approved architectural rendering or existing building. Do not publish the architectural reference photograph as-is; it contains unrelated details and needs permission, redaction and preferably a digital replacement.
- Never invent legal details, priest name/quote, bank account, construction progress, permits, fundraising totals, addresses, service times or dates. Centralize unknown fields as null; hide public placeholders; disable donation copying until confirmed data are present. Use neutral unavailable-state messaging. No fake IBANs, even in production previews.
- No deployment to production until launch checklist is satisfied or owner explicitly approves a limited release that does not make unsupported claims. Do not commit credentials. Legal content is provisional and must reflect actual data processing and current Romanian law.
- Keep components reusable, accessible and responsive. Maintain clear focus states, reduced motion support, readable font sizes and WCAG AA contrast as target. All donor CTAs use the same accessible modal. Personal data is collected only through form 230 and pomelnice, with explicit consent; every admin read or change must check the session on the server. Never log CNPs, names or signatures.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## V2 maintenance
Design for phones first using min-width breakpoints. Keep the artistic comparison registered to the original concept. Use only the supplied public pastoral profile. Keep private personal data outside project files. Test all nine widths from 320 to 1920 px.
