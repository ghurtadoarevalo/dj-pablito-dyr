import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Guards the one thing that must never regress: no measurement is loaded before
// the visitor accepts. GTM lives behind the consent gate, not in the HTML.
const layout = readFileSync("src/layouts/Layout.astro", "utf8");

describe("measurement is gated by consent", () => {
  it("does not ship the tag manager in the document", () => {
    expect(layout).not.toContain("googletagmanager");
    expect(layout).not.toContain("GTM-NHJVZH6D");
  });

  it("renders the banner and initialises the gate", () => {
    expect(layout).toContain("ConsentBanner");
    expect(layout).toContain("initConsentBanner");
  });

  it("does not emit keyword stuffing or a second robots tag", () => {
    expect(layout).not.toContain('name: "keywords"');
    expect(layout).not.toContain('{ name: "robots"');
  });
});
