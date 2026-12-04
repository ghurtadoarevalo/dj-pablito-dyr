import { describe, expect, it } from "vitest";
import { SERVICE_PAGES, getServicePage } from "./service-pages";
import { SERVICE_PLANS } from "./services";
import { TESTIMONIALS } from "./testimonials";

const APPROVED_SLUGS = [
  "matrimonios",
  "cumpleanos",
  "karaoke",
  "eventos-corporativos",
  "eventos-municipales",
] as const;

// Copy ships to visitors: it has to be long enough to answer the query, not a
// one-line doorway page.
const MIN_WORDS = 400;

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function copyWords(page: (typeof SERVICE_PAGES)[number]): number {
  return (
    page.intro.reduce((total, paragraph) => total + words(paragraph), 0) +
    page.includes.reduce((total, item) => total + words(item), 0) +
    page.faqs.reduce(
      (total, faq) => total + words(faq.question) + words(faq.answer),
      0,
    )
  );
}

describe("service pages", () => {
  it("publishes exactly the approved URLs", () => {
    expect(SERVICE_PAGES.map((page) => page.slug)).toEqual([
      ...APPROVED_SLUGS,
    ]);
    for (const slug of APPROVED_SLUGS) {
      expect(getServicePage(slug)).toBeDefined();
    }
  });

  it("gives every page its own title, heading and keyword", () => {
    const titles = SERVICE_PAGES.map((page) => page.title);
    const headings = SERVICE_PAGES.map((page) => page.h1);
    const labels = SERVICE_PAGES.map((page) => page.navLabel);

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(headings).size).toBe(headings.length);
    expect(new Set(labels).size).toBe(labels.length);

    for (const page of SERVICE_PAGES) {
      expect(page.title.length).toBeLessThanOrEqual(60);
      expect(page.title).toMatch(/Dyr Producciones/);
      expect(page.description.length).toBeGreaterThanOrEqual(100);
      expect(page.description.length).toBeLessThanOrEqual(170);
      // The primary keyword leads the heading, so the page has one clear target.
      expect(page.h1.toLowerCase()).toContain("santiago");
    }
  });

  it("carries enough distinct copy and a real FAQ", () => {
    for (const page of SERVICE_PAGES) {
      expect(copyWords(page)).toBeGreaterThanOrEqual(MIN_WORDS);
      expect(page.intro.length).toBeGreaterThanOrEqual(3);
      expect(page.includes.length).toBeGreaterThanOrEqual(5);
      expect(page.faqs.length).toBeGreaterThanOrEqual(3);
      for (const faq of page.faqs) {
        expect(faq.question.trim().length).toBeGreaterThan(10);
        expect(faq.answer.trim().length).toBeGreaterThan(60);
      }
      expect(page.whatsappMessage).toMatch(/^Hola,/);
    }
  });

  it("only recommends packs that exist and cites real testimonials", () => {
    const planIds = new Set(SERVICE_PLANS.map((plan) => plan.id));
    const handles = new Set(TESTIMONIALS.map((item) => item.handle));

    for (const page of SERVICE_PAGES) {
      expect(page.recommendedPlanIds.length).toBeGreaterThanOrEqual(1);
      for (const id of page.recommendedPlanIds) {
        expect(planIds.has(id)).toBe(true);
      }
      for (const handle of page.testimonialHandles) {
        expect(handles.has(handle)).toBe(true);
      }
      if (page.reel) {
        expect(page.reel.code).toMatch(/^[A-Za-z0-9_-]{8,}$/);
        expect(page.reel.title.trim().length).toBeGreaterThan(10);
      }
    }
  });
});
