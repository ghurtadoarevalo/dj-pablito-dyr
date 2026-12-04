/**
 * GTM bridge.
 *
 * The site never talks to GA4 directly: it pushes named events into
 * `dataLayer` and the container owns the tags, triggers and parameters
 * (see docs/analytics.md). Keeping the vendor out of the code means the
 * measurement plan can change without shipping a build.
 */

import { readConsent } from "./consent";

export const ANALYTICS_EVENTS = {
  whatsappClick: "whatsapp_click",
  generateLead: "generate_lead",
} as const;

type DataLayerPayload = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerPayload[];
  }
}

const WHATSAPP_LINK_SELECTOR = 'a[href^="https://wa.me/"]';

export function pushDataLayerEvent(payload: DataLayerPayload): void {
  if (typeof window === "undefined") return;
  // Nothing is queued before consent. GTM replays the whole dataLayer when it
  // loads, so a later acceptance must not send interactions that happened while
  // measurement was off.
  if (readConsent() !== "granted") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
}

/**
 * Where the click came from, in this order: an explicit `data-cta` attribute,
 * the id of the section that contains the link, the header, the footer.
 */
export function resolveCtaLocation(link: Element): string {
  const explicit = link.getAttribute("data-cta");
  if (explicit) return explicit;

  const section = link.closest("section[id]");
  if (section) return section.id;

  if (link.closest("header")) return "header";
  if (link.closest("footer")) return "footer";

  return "unknown";
}

/**
 * One delegated listener for every WhatsApp link on the page: the header CTA,
 * the hero, each pack card, the service pages and the contact fallback.
 */
export function installWhatsAppTracking(doc: Document = document): () => void {
  const handler = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const link = target.closest(WHATSAPP_LINK_SELECTOR);
    if (!link) return;

    pushDataLayerEvent({
      event: ANALYTICS_EVENTS.whatsappClick,
      cta_location: resolveCtaLocation(link),
      link_text: (link.textContent ?? "").trim().slice(0, 80),
      page_path: doc.location.pathname,
    });
  };

  doc.addEventListener("click", handler);

  return () => doc.removeEventListener("click", handler);
}
