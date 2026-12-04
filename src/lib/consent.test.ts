import { beforeEach, describe, expect, it } from "vitest";
import {
  CONSENT_COOKIE,
  CONSENT_STORAGE_KEY,
  initConsentBanner,
  loadTagManager,
  purgeAnalyticsCookies,
  readConsent,
  writeConsent,
} from "./consent";

// This jsdom build exposes no window.localStorage, so the suite exercises the
// cookie fallback for persistence and a fake store for the storage path. Both
// are production paths: `readConsent` tries storage first, then the cookie.
function clearConsentCookie(): void {
  document.cookie = `${CONSENT_COOKIE}=; Max-Age=0; Path=/`;
}

function setConsentCookie(value: string): void {
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=600; Path=/`;
}

function fakeStore(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

const bannerMarkup = `
  <section id="consent-banner" hidden>
    <button data-consent-accept>Aceptar</button>
    <button data-consent-reject>Rechazar</button>
  </section>
  <button data-consent-open>Cookies</button>
`;

const banner = () => document.getElementById("consent-banner")!;
const gtmScript = () =>
  document.querySelector('script[src*="googletagmanager.com/gtm.js"]');

function resetDom(): void {
  clearConsentCookie();
  document.body.innerHTML = "";
}

describe("consent storage", () => {
  beforeEach(resetDom);

  it("returns null without a valid decision", () => {
    expect(readConsent()).toBeNull();
    expect(readConsent(fakeStore({ [CONSENT_STORAGE_KEY]: "maybe" }))).toBeNull();
  });

  it("reads the decision from storage first", () => {
    const store = fakeStore({ [CONSENT_STORAGE_KEY]: "granted" });

    expect(readConsent(store)).toBe("granted");
  });

  it("falls back to the cookie when storage is empty", () => {
    setConsentCookie("denied");

    expect(readConsent(fakeStore())).toBe("denied");
  });

  it("records the decision in both places", () => {
    const store = fakeStore();

    writeConsent("granted", store);

    expect(store.getItem(CONSENT_STORAGE_KEY)).toBe("granted");
    expect(readConsent(fakeStore())).toBe("granted");
  });

  it("survives storage that throws", () => {
    const broken = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };

    expect(readConsent(broken)).toBeNull();
    expect(() => writeConsent("denied", broken)).not.toThrow();
    expect(readConsent(null)).toBe("denied");
  });
});

describe("tag manager loading", () => {
  beforeEach(() => {
    window.dataLayer = [];
    document.head
      .querySelectorAll('script[src*="googletagmanager.com"]')
      .forEach((node) => node.remove());
  });

  it("injects the container once and pushes the start event", () => {
    expect(loadTagManager(document)).toBe(true);
    expect(loadTagManager(document)).toBe(false);

    expect(gtmScript()).not.toBeNull();
    expect((gtmScript() as HTMLScriptElement).async).toBe(true);
    expect(window.dataLayer).toHaveLength(1);
    expect(window.dataLayer?.[0]).toMatchObject({ event: "gtm.js" });
  });
});

describe("consent banner", () => {
  beforeEach(() => {
    window.dataLayer = [];
    document.cookie = "_ga=GA1.1.123; path=/";
    document.head
      .querySelectorAll('script[src*="googletagmanager.com"]')
      .forEach((node) => node.remove());
    resetDom();
    document.body.innerHTML = bannerMarkup;
  });

  it("asks when there is no decision and loads nothing", () => {
    initConsentBanner(document);

    expect(banner().hidden).toBe(false);
    expect(gtmScript()).toBeNull();
  });

  it("accepts: hides, stores and loads the container", () => {
    initConsentBanner(document);
    document.querySelector<HTMLElement>("[data-consent-accept]")!.click();

    expect(banner().hidden).toBe(true);
    expect(readConsent()).toBe("granted");
    expect(gtmScript()).not.toBeNull();
  });

  it("rejects: hides, stores and clears measurement cookies", () => {
    initConsentBanner(document);
    document.querySelector<HTMLElement>("[data-consent-reject]")!.click();

    expect(banner().hidden).toBe(true);
    expect(readConsent()).toBe("denied");
    expect(gtmScript()).toBeNull();
    expect(document.cookie).not.toContain("_ga=GA1.1.123");
  });

  it("honours a previous acceptance on load", () => {
    setConsentCookie("granted");

    initConsentBanner(document);

    expect(banner().hidden).toBe(true);
    expect(gtmScript()).not.toBeNull();
  });

  it("honours a previous rejection on load", () => {
    setConsentCookie("denied");

    initConsentBanner(document);

    expect(banner().hidden).toBe(true);
    expect(gtmScript()).toBeNull();
  });

  it("reopens from the footer control and closes on Escape as a rejection", () => {
    setConsentCookie("granted");
    initConsentBanner(document);

    document.querySelector<HTMLElement>("[data-consent-open]")!.click();
    expect(banner().hidden).toBe(false);

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(banner().hidden).toBe(true);
    expect(readConsent()).toBe("denied");
  });
});

describe("cookie purge", () => {
  beforeEach(() => {
    document.cookie = "_ga=GA1.1.123; path=/";
    document.cookie = "_ga_ABC123=GS1.1.456; path=/";
    document.cookie = "theme=dark; path=/";
  });

  it("removes GA cookies and leaves the rest alone", () => {
    purgeAnalyticsCookies(document);

    expect(document.cookie).not.toContain("_ga=GA1.1.123");
    expect(document.cookie).not.toContain("_ga_ABC123");
    expect(document.cookie).toContain("theme=dark");
  });
});
