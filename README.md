# JagaNadi — Landing Page

A one-page marketing site for **JagaNadi**, an AI-powered wearable that helps prevent heat
stroke in Hajj and Umrah pilgrims by monitoring body temperature, heart rate, skin contact,
and movement in real time.

Built with plain **HTML5 + Tailwind CSS (CDN) + vanilla JavaScript**, [AOS](https://michalsnik.github.io/aos/)
for scroll-reveal animation, and [Lucide](https://lucide.dev) for icons. No build step, no
framework, no Bootstrap.

---

## 1. Folder structure

```
/
├── index.html              All markup, all 13 sections, one page
├── style.css                Design tokens + custom components/animations
├── script.js                 Nav, menu, counters, FAQ accordion, showcase tabs, parallax
├── README.md                 You are here
└── assets/
    └── images/
        ├── logo-mark.svg            Icon-only mark (used as favicon + in the comparison table)
        ├── logo-full.svg            Full logo lockup, dark text — used in the navbar
        ├── logo-full-light.svg      Full logo lockup, white text — used in the footer
        ├── og-cover.svg             Social-share preview image (og:image / twitter:image)
        ├── wearable-front.svg       Product illustration — front view
        ├── wearable-side.svg        Product illustration — side view
        ├── wearable-back.svg        Product illustration — back / sensor plate view
        ├── wearable-internal.svg    Exploded internal-components illustration
        ├── avatar-founder.svg       Team placeholder avatar
        ├── avatar-engineer.svg      Team placeholder avatar
        ├── avatar-designer.svg      Team placeholder avatar
        └── avatar-advisor.svg       Team placeholder avatar
```

## 2. Running it locally

This is a static site — there's nothing to install or compile.

- **Quickest:** double-click `index.html` to open it in a browser.
- **Recommended:** serve it through a tiny local server so every relative path behaves
  exactly like it will on a real host:
  ```bash
  npx serve .
  # or
  python3 -m http.server 8080
  ```

You need an internet connection for the page to look right — Tailwind, Google Fonts, AOS,
and Lucide are all loaded from CDNs (see section 5 for why, and how to change that).

---

## 3. Everything in this build is a placeholder — here's what to swap

The brief asked for temporary assets so the layout and code never have to change later.
Every placeholder is a real, working file — just replace the file, keep the filename, and
the site updates automatically.

### Logo
| File | Used in | Notes |
|---|---|---|
| `logo-mark.svg` | favicon, comparison table | Square, 1:1. Keep it simple — it gets shown very small. |
| `logo-full.svg` | navbar | Dark text, for light backgrounds. |
| `logo-full-light.svg` | footer | White/gold text, for the dark-green footer. |

If your real logo is a single file that works on both light and dark backgrounds, you can
point both `logo-full.svg` and `logo-full-light.svg` at the same file.

### Product photos
| File | Replaces |
|---|---|
| `wearable-front.svg` | Front view (also the hero's floating device image) |
| `wearable-side.svg` | Side profile |
| `wearable-back.svg` | Back / sensor contact plate |
| `wearable-internal.svg` | Exploded / internal components view |

These can become `.jpg`, `.png`, or `.webp` real photos — just update the file **extension**
in the two places each filename appears in `index.html` (use your editor's find-and-replace
for `wearable-front.svg`, etc.). Aim for a transparent or white background and roughly the
same square-ish aspect ratio so nothing in the layout shifts.

### Team
Open `index.html`, find `<!-- TEAM -->`, and replace the four placeholder names, roles,
one-line bios, avatar images, and the `href="#"` LinkedIn links with the real team.

### Contact details
Search `index.html` for these placeholders and replace every occurrence:
- `hello@jaganadi.id` — email
- `+62 812-0000-0000` / `628120000000` — WhatsApp number (the digits-only version is used
  in the `wa.me` link)
- `@jaganadi.id` / `instagram.com/jaganadi.id` — Instagram
- `Jakarta, Indonesia` — HQ location (shown as a stylized map card, not a live Google Map —
  swap in a real embed if you want one)

### Contact form
The form in the **Contact** section is front-end only right now (it shows a confirmation
message but doesn't send anything). Before launch, connect it to a form backend such as
[Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), Netlify Forms, or
your own endpoint, by setting the `<form action="...">` attribute and adjusting
`script.js` if you want custom success/error handling.

### Illustrative numbers & copy
A few numbers on the page are **design targets or roadmap goals**, not measured results
(the company is pre-pilot) — e.g. the 15-minute early-warning target, the "pilot partners
targeted by 2027" stat, and the team bios/timeline. Update these as real data, dates, and
partnerships are confirmed.

### Social-share image
`og-cover.svg` is used for `og:image`/`twitter:image`. SVG works in many modern crawlers,
but for the widest compatibility (older crawlers, some chat apps), export a 1200×630 JPG or
PNG version before launch and point the two `content="assets/images/og-cover.svg"` meta
tags at it instead.

---

## 4. Design tokens

| Token | Value | Used for |
|---|---|---|
| `--color-primary` (emerald) | `#0D5C4B` | Primary brand color |
| `--color-primary-dark` | `#07241D` | Dark sections, headings |
| `--color-primary-light` | `#13816A` | Gradients, hovers |
| `--color-primary-tint` | `#E8F3F0` | Light section backgrounds, icon chips |
| `--color-gold` | `#C9A227` | Accent — used sparingly (CTAs, highlights, the pulse dot) |
| `--color-gray` | `#F8F9FA` | Alternating section background |
| `--color-text` | `#1A1A1A` | Body text |
| Risk colors | green `#16A34A` / yellow `#D97706` / red `#DC2626` | Risk-level indicator only |

Fonts: **Poppins** (display/headings) and **Inter** (body), both via Google Fonts.
Spacing follows an 8px rhythm (8 / 16 / 24 / 32 / 48 / 64 / 88 / 112px).

The recurring "pulse-ring" motif (a heartbeat line breaking through a circular ring, with a
gold dot at the peak) is the signature visual element — it appears in the logo, the hero
device, the risk indicators, and the comparison table.

---

## 5. Notes on the tech stack

- **Tailwind CSS** is loaded via the CDN "Play" build (`cdn.tailwindcss.com`) so there's no
  build step. This is great for a demo/competition site but compiles Tailwind in the
  browser on every load. For a production deploy, run a real Tailwind build (`npx
  tailwindcss init`, point it at `index.html`, output a compiled `style.tailwind.css`, and
  swap the `<script src="...cdn.tailwindcss.com">` for that file) for faster load times.
- **AOS** and **Lucide** are also loaded from CDNs (unpkg). If you need the site to work
  fully offline or behind a strict CSP, download these libraries and self-host them instead.
- All custom animation, glassmorphism, and component styling lives in `style.css` — Tailwind
  utility classes handle layout and spacing, custom CSS handles anything Tailwind's
  utilities don't cover.
- `prefers-reduced-motion` is respected — animations are minimized for users who request it.

## 6. Before launch checklist

- [ ] Replace all placeholder assets and content listed in section 3
- [ ] Connect the contact form to a real backend
- [ ] Update `canonical`, `og:url`, and the Schema.org block with the real domain
- [ ] Export a JPG/PNG `og-cover` for social sharing
- [ ] Swap the Tailwind CDN for a compiled build (see section 5)
- [ ] Run a Lighthouse pass (performance, accessibility, SEO) on the real hosted URL
