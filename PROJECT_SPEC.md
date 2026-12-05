# V1 project specification

## Context and scope
User is building the site with ChatGPT then implementing in Codex. Parish recently legally founded according to the user; first architectural sketch received. Church is not yet a completed or operational building. Do not claim works started physically unless confirmed. Two source images: AI-generated future church concept and photographed site plan (see assets). Main purpose is support for construction through bank transfer; secondary purpose trust in parish and priest. User approved the Divine Light 2.0 palette. All specific copy in CONTENT_RO is proposed for review, not formally approved by the parish.

## Homepage (single landing page)
1. Header: simple white background, name and Oradea, optional simple Orthodox mark (not an invented official logo), navigation Acasă, Despre proiect, Părintele paroh, CTA Donează. Mobile accessible menu. No fake official logo.
2. Hero: H1 Biserica Ortodoxă „Întâmpinarea Domnului”, Oradea; explicitly mark current stage; message „Împreună zidim un lăcaș de credință.” (proposed), CTAs Susține construcția (modal) and Descoperă proiectul (anchor). 45/55 editorial split, concept image with accurate disclosure.
3. Short project section (#proiect), proposed addition to build trust. Describe foundation of parish and receipt of initial plans. Compact timeline only: parish founded, initial plans received, preparation stage, construction and completion future. No percentages, budgets, dates or permit claims. Plan dimensions are provisional and not needed for V1; hide until approved. Optionally add approved clean architectural plan later. No raw photographed plan in public site.
4. Priest section: editorial portrait (when available), actual verified motto, name, Cunoaște părintele linking to /parintele-paroh. If missing, use neutral text and no fake quote or photo. Dedicated page exists in development; no fabricated biography. Hide navigation to unfinished public page or display truthful limited info as appropriate.
5. Donation section (#donatii): Mineral Blue contrast, restrained gold ornaments, text in CONTENT_RO, CTA Donează pentru biserică. No guilt, guarantees, pressure or commercial language.
6. Footer: deep Mineral Blue, NAP and legal identity fields only when available, navigation, legal links, optional credit breje.studio subject to approval. No fictional address or phone. No unapproved maps embed.

## Donation modal
One reusable component accessible from header, hero, donation section and future pages. Accessible dialog (focus trap, focus restore, ESC, overlay close, labelled title and description, mobile layout); display verified legal beneficiary, IBAN, bank, currency, transfer reference (proposed „Donație construcție biserică”). Copy buttons for account and reference; accessible live confirmation on successful copy, handle clipboard errors and allow manual selection. No card payment, no form, no tracking, no confirmation that bank transfer occurred. Only enable when verified by parish and populated; otherwise show a transparent message that bank details will be published after confirmation, without fake values. Keep CTA opening the modal even while details are pending; copy IBAN disabled. No need for backend.

## Routes
- `/` landing
- `/parintele-paroh` dedicated priest page
- `/politica-de-confidentialitate` actual data-processing disclosure pending verification
- `/politica-cookies` actual technologies used
- `/informatii-donatii` donation information (official details and scope once confirmed)
- robots and sitemap configured with actual domain and release status. Noindex previews; avoid indexing placeholder legal pages before launch. Only link useful, accurate pages publicly.

## Config
Centralize in `src/config/parish.ts` or equivalent: displayName, legalName, city, county, country, fiscalCode, legalAddress, constructionAddress, diocese, phone, email, priest.name, portrait, motto, biography, donation.enabled, beneficiary, iban, bank, currency, reference. Unknown fields null; city Oradea, county Bihor, country România; donation enabled false; RON proposed default, verify. Site domain configurable; no invented URL. Validate donation completeness before rendering active copy. Content centralized in `src/content/`.

## Architecture
Next.js App Router + strict TS + React + Tailwind + CSS variables + next/font + next/image + Lucide React + Radix Dialog or equivalent. Server components default, client only for dialog/menu/copy where needed. No DB, auth, CMS, payment processor or analytics. Deployment target Vercel, but do not deploy without instruction. Existing package manager preferred; if empty, initialize non-destructively. Suggested layout:
```
src/app/{layout.tsx,page.tsx,globals.css,robots.ts,sitemap.ts}
src/app/parintele-paroh/page.tsx
src/app/politica-de-confidentialitate/page.tsx
src/app/politica-cookies/page.tsx
src/app/informatii-donatii/page.tsx
src/components/layout/{Header,Footer}.tsx
src/components/sections/{Hero,ConstructionProject,ConstructionTimeline,ParishPriest,DonationCTA}.tsx
src/components/donations/{DonationProvider,DonationModal,DonationButton}.tsx
src/components/ui/
src/config/{parish,site}.ts
src/content/{homepage,priest}.ts
public/images/church-concept.webp
```
Actual structure may vary if justified; preserve design and behavior.

## SEO & accessibility
Romanian lang=ro; semantic headings, proper alt text, keyboard navigation, contrast checks, mobile touch targets, responsive optimized images, avoid CLS, reduced motion. Meta title `Biserica Ortodoxă Întâmpinarea Domnului | Oradea`; description in CONTENT_RO. Set canonical/OG URL only after domain known. Organization and WebSite schema for confirmed parish/site; Person when verified info available; Church only when appropriate to actual status. Do not misrepresent future building as existing or open. No fictitious service hours or ratings. Performance target strong Core Web Vitals; measure if possible, don't claim scores without tests.

## Legal and privacy
Not legal advice or legal certification. Final Romanian 2026 requirements must be verified before publication based on exact entity status, hosting, cookies and donation procedures. NAP + legal entity name, CIF, official seat, official contact, eparchial affiliation as confirmed. GDPR privacy information must match actual controllers, processors, legal bases, retention and rights, including hosting logs and actual donation data handling; religious-belief inference may be sensitive. No nonessential tracking, third-party maps embeds, marketing pixels, remote font loading or analytics by default. Assess cookie/storage consent based on actual implementation, not assumption; no unnecessary banner if no consent-requiring operations. Do not automatically add consumer e-commerce/SAL links if site is not commercial; verify applicability. Confirm photo usage permission, banking details and donation policy. No generic legal boilerplate masquerading as verified compliance.

## Acceptance criteria
- All approved palette tokens and layout principles applied consistently.
- Clear first-screen identity and construction preparation status; visible concept-image disclaimer.
- Hero, project, priest, donation and footer sections work on mobile and desktop.
- Every donation CTA opens same modal; no copy of nonexistent IBAN; successful copy feedback only after actual clipboard success.
- No fake factual information, testimonials, financial targets or priest quotes; no raw plan exposed publicly.
- No nonessential tracking; all dependencies justified.
- Production build, type-check and lint pass or report specific blockers; inspect desktop/mobile visuals where available.
- Document files changed, how to run, pending inputs and tests performed. Do not deploy yet.

## V2 — De la credință la temelie (current)
Homepage sequence: visual hero, accessible native-range sketch comparison, four verified stages, two native scroll-snap priest mottos, symbolic Byzantine masonry and shared donation dialog. The comparison illustrates an artistic vision. The priest route contains the supplied pastoral profile and first-person memorandum. Copy actions cover beneficiary, IBAN and reference after verification. Existing release gates still apply.
