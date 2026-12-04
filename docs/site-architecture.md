# Site Architecture — Dyr Producciones

Status: proposal. Nothing here is implemented yet.
Scope: page hierarchy, URLs, navigation, internal linking and keyword mapping for
`https://djpablitodyr.cl`, from the current single-page build (`feat/warm-redesign`).

## Context

| Item | Value |
| --- | --- |
| Site type | Small business / local service |
| Business | DJ, sound, lighting, karaoke and animation for events in Santiago and Maipú |
| Audiences | Private celebrations, weddings and golden anniversaries, companies and municipalities |
| Today | One URL (`/`) with 9 anchor sections, ~2,000 words, 5 packs from $150.000 to $400.000 CLP |
| Platform | Astro 4 static, `trailingSlash: "always"`, sitemap via `@astrojs/sitemap` |
| Main gap | A single URL cannot rank for separate event-type intents |

The one-pager is the conversion engine and stays. What it cannot do is rank for
"DJ para matrimonios" and "karaoke para eventos" at the same time, because it has no
wedding content, no karaoke-specific logistics and no dedicated entry point.

Rule for this site: **flat, 1-2 levels, every page reachable from the header.**
No commune pages (20 landings for 20 comunas) — at this scale that is a doorway
pattern and it dilutes the pages that do have unique content.

## 1. Page hierarchy

```
Homepage (/)
├── Servicios (/servicios/)
│   ├── Matrimonios (/servicios/matrimonios/)
│   ├── Cumpleaños (/servicios/cumpleanos/)
│   ├── Karaoke (/servicios/karaoke/)
│   ├── Eventos corporativos (/servicios/eventos-corporativos/)
│   └── Eventos municipales (/servicios/eventos-municipales/)
└── (anchors kept on the homepage: #services, #equipment, #mixing, #eventos, #faq, #bio, #contact)

Later, only with real content behind it:
└── Blog (/blog/)
    └── Cuánto cuesta un DJ en Santiago (/blog/cuanto-cuesta-un-dj-en-santiago/)
```

Not recommended: `/precios/`, `/equipamiento/` and `/sobre-dyr/`.
The homepage already owns prices, equipment and bio with real content. Splitting them
creates near-duplicate pages and weakens the page that converts.

## 2. Visual sitemap

```mermaid
graph TD
    HOME["Homepage /<br/>brand + packs + prices"] --> SERV["Servicios /servicios/"]
    HOME --> A1["#services packs"]
    HOME --> A2["#mixing mixes"]
    HOME --> A3["#eventos real events"]
    HOME --> A4["#bio bio"]
    HOME --> A5["#contact contact"]

    SERV --> MAT["/servicios/matrimonios/"]
    SERV --> CUM["/servicios/cumpleanos/"]
    SERV --> KAR["/servicios/karaoke/"]
    SERV --> COR["/servicios/eventos-corporativos/"]
    SERV --> MUN["/servicios/eventos-municipales/"]

    MAT --> CTA["WhatsApp prefilled<br/>matrimonio"]
    CUM --> CTA
    KAR --> CTA
    COR --> CTA
    MUN --> CTA
```

## 3. URL map

| Page | URL | Parent | Nav location | Priority |
| --- | --- | --- | --- | --- |
| Homepage | `/` | — | Logo | Critical |
| Services hub | `/servicios/` | Home | Header dropdown trigger | High |
| Weddings | `/servicios/matrimonios/` | Services | Header dropdown | High |
| Birthdays | `/servicios/cumpleanos/` | Services | Header dropdown | High |
| Karaoke | `/servicios/karaoke/` | Services | Header dropdown | High |
| Corporate | `/servicios/eventos-corporativos/` | Services | Header dropdown | Medium |
| Municipal | `/servicios/eventos-municipales/` | Services | Header dropdown | Medium |
| Blog post (later) | `/blog/cuanto-cuesta-un-dj-en-santiago/` | Blog | Footer | Medium |

URL conventions: Spanish, lowercase, hyphen-free single words where possible, no
accents (`cumpleanos`, not `cumpleaños`), trailing slash enforced by the build.

## 4. Keyword map

| URL | Primary | Secondary | Intent |
| --- | --- | --- | --- |
| `/` | `dj profesional santiago` | `dyr producciones`, `precio dj santiago` | Brand, head, price |
| `/servicios/` | `servicios de dj en santiago` | `dj para eventos santiago` | Hub |
| `/servicios/matrimonios/` | `dj para matrimonios santiago` | `musica para matrimonio santiago`, `dj matrimonio maipu` | High intent, high value |
| `/servicios/cumpleanos/` | `dj para cumpleanos santiago` | `dj cumpleanos adulto`, `animacion cumpleanos` | Volume |
| `/servicios/karaoke/` | `karaoke para eventos santiago` | `dj karaoke santiago`, `animacion karaoke` | Differentiator, low competition |
| `/servicios/eventos-corporativos/` | `dj para eventos corporativos santiago` | `sonido e iluminacion empresa` | B2B |
| `/servicios/eventos-municipales/` | `dj para eventos municipales` | `animacion evento municipal santiago` | Low competition, public sector |

Cannibalization rules:

- The homepage keeps the packs, the prices, the FAQ and the bio. Service pages link
  to `/#services` for the full table; they never repeat it.
- No service page targets `precio dj santiago`. That query belongs to `/` via its
  visible prices and the FAQ block.
- One primary keyword per URL. If a second query needs its own content, it becomes a
  page; it never becomes a second H1 on the same page.

## 5. Titles and H1s

`Layout.astro` currently hardcodes `| DJ Profesional en Chile` in three places
(title, og:title, twitter:title, lines 141/146/169). That must become a single
`fullTitle` prop before any per-page title work, otherwise every page inherits a
duplicated suffix.

| URL | `<title>` | `<h1>` |
| --- | --- | --- |
| `/` | `DJ Profesional en Santiago y Maipú \| Dyr Producciones` | `DJ para tu evento en Santiago` (tagline becomes the subhead) |
| `/servicios/` | `Servicios de DJ en Santiago \| Dyr Producciones` | `Servicios de DJ, sonido e iluminación` |
| `/servicios/matrimonios/` | `DJ para Matrimonios en Santiago \| Dyr Producciones` | `DJ para matrimonios en Santiago` |
| `/servicios/cumpleanos/` | `DJ para Cumpleaños en Santiago \| Dyr Producciones` | `DJ para cumpleaños en Santiago` |
| `/servicios/karaoke/` | `Karaoke para Eventos en Santiago \| Dyr Producciones` | `Karaoke para eventos en Santiago` |
| `/servicios/eventos-corporativos/` | `DJ para Eventos Corporativos en Santiago \| Dyr Producciones` | `DJ y sonido para eventos corporativos en Santiago` |
| `/servicios/eventos-municipales/` | `DJ para Eventos Municipales en Santiago` | `DJ para eventos municipales en Santiago` |

## 6. Navigation spec

Header (6 items + CTA, replacing today's 8 anchors):

1. `Servicios` — plain link to `/servicios/`. The hub links the five pages; a hover
   dropdown was dropped because it needs extra keyboard handling for no gain at this
   size.
2. `Mixes` → `/#mixing`
3. `Precios` → `/#services`
4. `Equipos` → `/#equipment`
5. `Bio` → `/#bio`
6. `Contacto` → `/#contact`
7. CTA button: `Cotiza por WhatsApp`

Dropped from the header: `Inicio` (the logo links home) and `Preguntas` (linked from
the body and the footer). `Eventos` moves to the footer.

Navigation behaviour changes:

- Anchor items are cross-page absolute (`/#mixing`) so they work from `/servicios/*`.
  The scroll spy only runs on the homepage; on a subpage the current item is the
  section the URL belongs to.
- The desktop social icons move to the mobile drawer to make room for the WhatsApp CTA.
- Footer gains a `Servicios` column with the five pages.

Breadcrumbs on every subpage, using real URLs (the current `BreadcrumbList` uses
`#services` fragments and Google discards those):

```
Inicio > Servicios > Matrimonios
```

## 7. Internal linking plan

Hub and spokes: `/servicios/` is the hub, the five service pages are spokes.

Every service page links to:

- `/servicios/` (breadcrumb + "ver todos los servicios")
- `/#services` with descriptive anchor text ("packs y precios")
- `/#contact` or the prefilled WhatsApp URL as the primary CTA
- one or two sibling pages where the intent is adjacent (matrimonios ↔ karaoke,
  cumpleaños ↔ karaoke, corporativos ↔ municipales)

The homepage links to every service page from a new block placed before the packs,
using the event-type names as anchor text. That block is the only place the homepage
spells out "matrimonios", "cumpleaños" and "karaoke" as links, which fixes the
orphan risk and gives the pages their first inbound link.

## 8. Page template (every service page)

1. `h1` with the primary keyword, one only.
2. Two or three lines of event-specific context (what actually happens, timing).
3. `Qué incluye` — sound, lighting, MC/animation, playlist planning, karaoke when it
   applies.
4. Recommended pack plus its real price, linking to `/#services` for the full table.
5. Two real testimonials from that event type, with the Instagram handle.
6. Real photos or video from that event type.
7. Three or four FAQs specific to the event type, with `FAQPage` schema.
8. Prefilled WhatsApp CTA carrying the event type.
9. Breadcrumb and footer.

Minimum 400-600 words of genuinely different content per page. If the only
difference is the H1 and the photo, the page is thin and should not ship.

Schema per page: `Service` (`areaServed` Santiago, `provider` → the `LocalBusiness`
`@id`), `FAQPage`, `BreadcrumbList` with absolute URLs. `LocalBusiness` is emitted on
every page with the same `@id`, so `provider` always points at a real entity instead of
a cross-page reference.

## 9. Implementation notes (Astro)

- `src/data/service-pages.ts` — one typed record per page (slug, nav label, title,
  h1, intro, includes, recommended pack id, testimonial handles, image, FAQs, WhatsApp
  message). Reuse `ServicePlanId` and the existing WhatsApp prefill helper.
- `src/pages/servicios/index.astro` — the hub.
- `src/pages/servicios/[slug].astro` with `getStaticPaths` over the data file.
- `src/layouts/ServicePage.astro` — shared shell (breadcrumb, hero, sections, CTA).
- `src/layouts/Layout.astro` — `fullTitle` prop, drop the hardcoded suffix, dedupe
  `og:type` and `robots`.
- `src/components/Navbar.tsx` — absolute anchors, dropdown, cross-page behaviour.
- Sitemap picks the new routes up automatically; no manual entry.
- No redirects needed: no existing URL changes.

Prerequisites fixed in the same pass:

- `public/robots.txt`: remove `Crawl-delay: 1` (Google ignores it, Bing throttles).
- `astro.config.mjs`: stop stamping `lastmod: new Date()` on every build.
- `public/og-image.png`: stays as is; it already matches the current claims.

## 10. Phases

| Phase | Deliverable | Pages | Depends on |
| --- | --- | --- | --- |
| 0 | Head and title refactor, robots/sitemap cleanup, GSC + GA4 setup | 0 | Nothing |
| 1 | Services hub, marriages, birthdays, karaoke, nav, breadcrumbs | 4 | Real wedding material |
| 2 | Corporate and municipal pages | 2 | Copy review with the owner |
| 3 | Price guide article, then one article per quarter | 1+ | Content plan |

Phase 0 first: it is a prerequisite for every title on the site, and Search Console
must exist before the new URLs go live so the launch is measurable.

## 11. Open inputs

- **Wedding material.** `src/assets/eventos/` has a golden anniversary, a birthday,
  a private party and a theatre, but no wedding. The marriages page currently uses the
  real reel *Bodas de oro con DJ y animación*, labelled as a golden anniversary, and
  carries no wedding photo. Needs 5-10 real wedding photos and, if available, a clip.
- **Pack-to-event mapping** to confirm with the owner: marriages → Gold Karaoke /
  Premium Infinity; birthdays → Celebration / Full Dancing; karaoke → Karaoke
  Dancing; corporate → Premium Infinity.
- **Municipal work**: is there real history (permits, municipal clients) to show? The
  page cites the Teatro Oriente reel only, and shows no testimonials because none of
  the real ones are from a municipal event. Same for the corporate page.
- **Google Business Profile**: category, service area, hours, services, photos and
  review requests must match the site's NAP (`+56 9 7176 8418`, Maipú).
