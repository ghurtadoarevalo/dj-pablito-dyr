# Analytics and Search Console

Operational notes for `djpablitodyr.cl`. The code never talks to GA4 directly: it pushes
named events into `dataLayer` and the GTM container owns the tags, triggers and
parameters. The measurement plan can change without a deploy.

## What the code emits

| Event | When | Parameters |
| --- | --- | --- |
| `whatsapp_click` | Any click on `a[href^="https://wa.me/"]`, through one delegated listener | `cta_location`, `link_text`, `page_path` |
| `generate_lead` | Contact form submitted with valid name and message | `lead_source` (`contact_form`), `event_type` |

Events are only queued with consent granted. GTM replays the whole `dataLayer` when
it loads, so a visitor who rejects and accepts later in the same session must not send
interactions that happened while measurement was off; `pushDataLayerEvent` checks the
stored decision and drops the event otherwise.

`cta_location` is resolved in this order: an explicit `data-cta` attribute, the id of the
section that contains the link, `header`, `footer`, then `unknown`. Values shipped today:
`header`, `mobile-menu`, `hero`, `pack-card`, `closing-band`, `service-hero`,
`service-pack`, `service-close`, `hub`, plus section ids such as `services`, `bio` and
`contact`.

Where it lives:

- `src/lib/analytics.ts` — the bridge, the location resolver and the delegated listener.
  Unit-tested in `src/lib/analytics.test.ts`.
- `src/layouts/Layout.astro` — installs the listener once per page.
- `src/components/Contact.tsx` — emits `generate_lead` after validation, before opening
  WhatsApp, so a blocked popup still counts as a lead attempt.

## GTM setup (container `GTM-NHJVZH6D`)

The container already has a GA4 tag with measurement ID `G-6JSBMJPN6B`. Nothing else is
hardcoded in the repo.

1. **Variables** — create Data Layer Variables for `cta_location`, `link_text`,
   `page_path`, `event_type`, `lead_source`.
2. **Triggers** — two *Custom Event* triggers: `whatsapp_click` and `generate_lead`.
3. **Tags** — two *Google Analytics: GA4 Event* tags using `G-6JSBMJPN6B`:
   - event name `whatsapp_click`, parameters `cta_location`, `link_text`, `page_path`;
   - event name `generate_lead`, parameters `lead_source`, `event_type`.
4. **GA4** — Admin → Custom definitions: register `cta_location`, `link_text`,
   `page_path`, `event_type`, `lead_source`. Mark `generate_lead` as a key event;
   `whatsapp_click` is usually a secondary key event.
5. **Verify** — GTM Preview against the deployed site, click one CTA per location, then
   publish the container.

`link_text` is free text and is truncated to 80 characters in code. Do not use it as a
primary dimension.

## Search Console

Not configured yet: no verification file and no verification meta tag in the repo.

1. Add the property. Domain property (DNS TXT) covers `www` and the apex at once and is
   the least fragile option for GitHub Pages.
2. For URL-prefix verification, use the HTML file: drop Google's
   `google<hash>.html` in `public/`. Astro copies `public/` into the build, so no code
   change is needed and the file has to be committed.
   The meta-tag route also works: it goes in `src/layouts/Layout.astro`, next to the
   other `<meta>` tags.
3. Submit `https://djpablitodyr.cl/sitemap-index.xml`.
4. After the next deploy, request indexing for the six new URLs. They are already in the
   sitemap: `/`, `/servicios/` and the five event pages.

## Consent

Chile's Ley 21.719 has been in force since 1 December 2026. Analytics cookies process
personal data, so the site asks first and loads nothing until the visitor accepts.

- `src/components/ConsentBanner.astro` is the non-modal banner. It is rendered `hidden`, so
  a returning visitor never sees it flash.
- `src/lib/consent.ts` holds the decision and owns the loading: `initConsentBanner()` reads
  the stored choice, shows the banner only when there is none, and calls `loadTagManager()`
  only on acceptance. There is no GTM tag in the HTML: **rejecting means zero requests to
  Google**, not a denied flag on an already-loaded container.
- Storage is `localStorage` (`djpablitodyr:analytics-consent:v1`) with a first-party cookie
  fallback (`djpablitodyr_consent`, 180 days) for browsers that block storage. The consent
  cookie is functional, not measurement.
- The footer `Cookies` button reopens the banner. Revoking writes `denied` and deletes the
  `_ga` / `_ga_*` cookies already written; the container cannot be unloaded from a live
  page, so a reload is the clean state.
- `/privacidad/` describes the real processing and needs a legal review before it is
  treated as final.

If the decision needs to change later, delete the stored key and the cookie; the banner
asks again on the next load.

## Not measured

- Instagram reel plays: the reels are third-party iframes.
- Phone calls: there is no `tel:` link on the site.
- Scroll depth and section engagement: not implemented; `whatsapp_click` with
  `cta_location` is the signal that matters for this business.
