/**
 * Cookie consent for analytics.
 *
 * The site loads no measurement at all until the visitor accepts. GTM is
 * injected on demand instead of sitting in the HTML, so "reject" means zero
 * requests to Google, not a denied consent flag on an already-loaded container.
 */

export type ConsentDecision = "granted" | "denied";

export const CONSENT_STORAGE_KEY = "djpablitodyr:analytics-consent:v1";

/** First-party, functional cookie used when localStorage is unavailable. */
export const CONSENT_COOKIE = "djpablitodyr_consent";

const CONSENT_MAX_AGE = 60 * 60 * 24 * 180;

export const GTM_ID = "GTM-NHJVZH6D";

type StorageLike = Pick<Storage, "getItem" | "setItem">;

function storage(): StorageLike | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readCookie(doc: Document): string | null {
  const match = doc.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${CONSENT_COOKIE}=`));

  return match ? decodeURIComponent(match.slice(CONSENT_COOKIE.length + 1)) : null;
}

function writeCookie(doc: Document, decision: ConsentDecision): void {
  doc.cookie = `${CONSENT_COOKIE}=${decision}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax`;
}

/**
 * localStorage first, first-party cookie as the fallback: a browser that blocks
 * storage must not make the banner lose the decision on every reload.
 */
export function readConsent(
  store: StorageLike | null = storage(),
  doc: Document = document,
): ConsentDecision | null {
  try {
    const raw = store?.getItem(CONSENT_STORAGE_KEY);
    if (raw === "granted" || raw === "denied") return raw;
  } catch {
    // fall through to the cookie
  }

  const cookie = readCookie(doc);
  return cookie === "granted" || cookie === "denied" ? cookie : null;
}

export function writeConsent(
  decision: ConsentDecision,
  store: StorageLike | null = storage(),
  doc: Document = document,
): void {
  try {
    store?.setItem(CONSENT_STORAGE_KEY, decision);
  } catch {
    // The cookie below still records the decision.
  }

  writeCookie(doc, decision);
}

/**
 * The official GTM loader, on demand. Idempotent: calling it twice does not
 * duplicate the container.
 */
export function loadTagManager(
  doc: Document = document,
  id: string = GTM_ID,
): boolean {
  if (doc.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${id}"]`)) {
    return false;
  }

  const view = doc.defaultView;
  if (!view) return false;

  view.dataLayer = view.dataLayer ?? [];
  view.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = doc.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  doc.head.appendChild(script);

  return true;
}

/**
 * Best effort on revocation: the container cannot be unloaded from a live page,
 * so the cookies it already wrote are removed. A reload starts clean.
 */
export function purgeAnalyticsCookies(doc: Document = document): void {
  const host = doc.location.hostname;
  const domains = new Set([host, `.${host}`, host.replace(/^www\./, "")]);

  for (const cookie of doc.cookie.split(";")) {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !/^_ga/.test(name)) continue;

    doc.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains) {
      doc.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
}

const BANNER_ID = "consent-banner";

/**
 * Wires the banner: shows it when there is no decision, loads GTM only on
 * acceptance, and lets the footer reopen the choice.
 */
export function initConsentBanner(doc: Document = document): void {
  const banner = doc.getElementById(BANNER_ID);
  if (!banner) return;

  const acceptButton = banner.querySelector<HTMLElement>(
    "[data-consent-accept]",
  );
  const show = (focus: boolean) => {
    banner.hidden = false;
    if (focus) acceptButton?.focus();
  };

  const decide = (decision: ConsentDecision) => {
    writeConsent(decision);
    banner.hidden = true;

    if (decision === "granted") {
      loadTagManager(doc);
    } else {
      purgeAnalyticsCookies(doc);
    }
  };

  const stored = readConsent();
  if (stored === "granted") {
    loadTagManager(doc);
  } else if (stored === null) {
    show(false);
  }

  banner
    .querySelector("[data-consent-accept]")
    ?.addEventListener("click", () => decide("granted"));
  banner
    .querySelector("[data-consent-reject]")
    ?.addEventListener("click", () => decide("denied"));

  doc.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.closest("[data-consent-open]")) return;
    event.preventDefault();
    show(true);
  });

  doc.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || banner.hidden) return;
    decide("denied");
  });
}
