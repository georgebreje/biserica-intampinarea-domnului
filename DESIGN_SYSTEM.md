# Divine Light 2.0 — Contemporary Orthodox Design System

Approved visual direction: light, refined, architectural, spiritual, contemporary but not commercial. Modernity through structure; spirituality through atmosphere; tradition through details. Think contemporary cultural institution and Orthodox heritage. No saturated royal blue or dull grey wash.

## Tokens
| Token | HEX | Use |
|---|---|---|
| Pure White | #FFFFFF | Primary background |
| Warm Ivory | #F5F3EE | Secondary sections |
| Mineral Blue | #344C61 | Primary actions, selected headings, footer |
| Soft Gold | #B59A60 | Thin decorative accents and symbols |
| Soft Black | #20252B | Primary text |
| Primary hover | #293E50 | Hover and deeper footer variant |
| Border | #E5E1D8 | Subtle separators |
| Muted text | #626B73 | Secondary text |

Approximate surface distribution: 55% white, 25% ivory, 15% blue, 5% gold (accent upper bound, not a quota); text independent. Avoid gold for essential text on white; check contrast on all actual surfaces. Additional functional colors only when necessary.

## Typography
Cormorant Garamond (400/500/600) for display, editorial headings and selective italic quotations; Manrope (400/500/600/700) for body/UI. Use next/font and Romanian diacritics (Latin extended), fallback Georgia/serif and sans-serif. Desktop hero 72–88px if space permits (long church title may need smaller fluid size), H1 56–72, H2 40–52, H3 28–36, body 16–18, labels 11–14. Mobile hero 42–48, H1 36–42, H2 30–36, body 16. Use clamp and test wrapping. Comfortable line height and reading width.

## Layout
1440px max container; 1200–1280 content; 680–760 reading width (740 default). 8px spacing scale. Section spacing 96–128 desktop (112 default), 48–64 mobile (56 default). Horizontal padding 48–64 desktop, 20–24 mobile. Editorial compositions, generous negative space, alternating white and ivory, a single strong Mineral Blue donation section. No grid-of-cards default. Architectural details should remain subtle.

## Components
Buttons: primary #344C61 on white text, hover #293E50, radius 6–8px, minimum 48px height, Manrope 600; secondary transparent with thin blue border, ivory hover; text links blue and clear underline/focus. Inputs 8px, cards 8–12px, images 12–16px (or simple arch where suited). Thin borders, almost no shadows. Lucide outlines 1.5–1.75px; gold accents on decorative symbols only. Icons never substitute essential labels. Orthodox symbolism accurate and respectful. Avoid excessive crosses, patterns or ornate backgrounds.

## Imagery
Use original supplied wide church concept, natural full composition, no dark overlay, no cropping that obscures domes; split hero approximately 45% text / 55% image, mobile stacked. Caption visibly identifies AI concept, not official rendering. Priest portrait only when supplied and approved; never generate substitute or invent appearance. Prefer authentic documentary photos as project progresses. No excessive HDR or artificial filters. Plan photo is reference-only, not production asset.

## Motion
Subtle fade and small vertical transitions; micro 150–250ms, entrance 400–650ms; ease cubic-bezier(0.22,1,0.36,1). Respect prefers-reduced-motion. No aggressive parallax, bouncing, scroll hijacking, unnecessary loading.

## Restrictions
No glassmorphism, neumorphism, metallic gradients, bright yellow, saturated royal blue, heavy shadows, oversized pills, commercial conversion pressure, fake testimonials, generic SaaS landing pages, bento grids, unnecessary badges or decorative overload.

## CSS reference
```css
:root {
  --color-primary: #344C61;
  --color-primary-hover: #293E50;
  --color-accent: #B59A60;
  --color-background: #FFFFFF;
  --color-surface: #F5F3EE;
  --color-border: #E5E1D8;
  --color-foreground: #20252B;
  --color-muted: #626B73;
  --color-on-primary: #FFFFFF;
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --container-max: 1440px;
  --content-max: 1280px;
  --reading-max: 740px;
  --section-spacing: 112px;
  --section-spacing-mobile: 56px;
  --transition-fast: 180ms;
  --transition-normal: 250ms;
  --transition-slow: 600ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}
```
Use next/font variables for font families; do not override the generated font variable with a non-loaded name.

## V2 composition (supersedes V1 hero sizing)
Use a 68px sticky mobile header, 35–42px mobile hero title, identity and status followed immediately by the full image and disclosure. Desktop uses a 42/58 split. Use ivory drawing paper, Mineral Blue linework, gold seams and connected stages. Quotes use local Cormorant Garamond Italic. Interactive targets are at least 44px. Motion is finite and optional.
