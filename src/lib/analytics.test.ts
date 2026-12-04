import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  ANALYTICS_EVENTS,
  installWhatsAppTracking,
  pushDataLayerEvent,
  resolveCtaLocation,
} from "./analytics";

const CONSENT_COOKIE = "djpablitodyr_consent";

function grantConsent(): void {
  document.cookie = `${CONSENT_COOKIE}=granted; Max-Age=600; Path=/`;
}

function clearConsent(): void {
  document.cookie = `${CONSENT_COOKIE}=; Max-Age=0; Path=/`;
}

let cleanup: (() => void) | null = null;

describe("analytics dataLayer bridge", () => {
  beforeEach(() => {
    window.dataLayer = [];
    document.body.innerHTML = "";
    grantConsent();
  });

  afterEach(() => {
    cleanup?.();
    cleanup = null;
  });

  it("pushes the event into dataLayer once consent is granted", () => {
    pushDataLayerEvent({ event: "test_event", value: 1 });

    expect(window.dataLayer).toEqual([{ event: "test_event", value: 1 }]);
  });

  it("queues nothing before consent", () => {
    clearConsent();
    document.body.innerHTML = `<section id="hero"><a href="https://wa.me/56971768418">Cotiza</a></section>`;

    pushDataLayerEvent({ event: "test_event" });
    cleanup = installWhatsAppTracking(document);
    document
      .querySelector("a")!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }));

    expect(window.dataLayer).toEqual([]);
  });

  it("resolves the CTA location from data-cta, section, header or footer", () => {
    document.body.innerHTML = `
      <header><a id="nav" href="https://wa.me/56971768418">Cotiza</a></header>
      <section id="services"><a id="pack" href="https://wa.me/56971768418" data-cta="service-pack">Pack</a></section>
      <footer><a id="foot" href="https://wa.me/56971768418">Escribir</a></footer>
      <a id="loose" href="https://wa.me/56971768418">Suelto</a>
    `;

    const byId = (id: string) => document.getElementById(id);

    expect(resolveCtaLocation(byId("nav")!)).toBe("header");
    expect(resolveCtaLocation(byId("pack")!)).toBe("service-pack");
    expect(resolveCtaLocation(byId("foot")!)).toBe("footer");
    expect(resolveCtaLocation(byId("loose")!)).toBe("unknown");
  });

  it("tracks every WhatsApp click with its location and page", () => {
    document.body.innerHTML = `
      <section id="hero">
        <a href="https://wa.me/56971768418?text=hola" data-cta="hero">
          Cotiza por WhatsApp
        </a>
      </section>
    `;

    cleanup = installWhatsAppTracking(document);
    document
      .querySelector("a")!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }));

    expect(window.dataLayer).toHaveLength(1);
    expect(window.dataLayer?.[0]).toMatchObject({
      event: ANALYTICS_EVENTS.whatsappClick,
      cta_location: "hero",
      link_text: "Cotiza por WhatsApp",
      page_path: window.location.pathname,
    });
  });

  it("ignores links that are not WhatsApp", () => {
    document.body.innerHTML = `<a href="/servicios/">Servicios</a>`;

    cleanup = installWhatsAppTracking(document);
    document
      .querySelector("a")!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }));

    expect(window.dataLayer).toEqual([]);
  });
});
