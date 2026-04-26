import { describe, it, expect } from "vitest";
import {
  business,
  services,
  trustPillars,
  testimonials,
  serviceAreas,
  faqs,
  navLinks,
} from "./content";

describe("content", () => {
  it("exposes complete business info", () => {
    expect(business.name).toBe("M Squared Heating and Air");
    expect(business.phone).toBe("(704) 929-8642");
    expect(business.phoneHref).toBe("tel:+17049298642");
    expect(business.email).toBe("matt@m2heatingandair.com");
    expect(business.city).toBe("Huntersville");
    expect(business.state).toBe("NC");
    expect(business.hours).toBe("Mon–Fri 8a–6p");
  });

  it("has exactly four service columns", () => {
    expect(services).toHaveLength(4);
    expect(services.map((s) => s.slug)).toEqual([
      "cooling",
      "heating",
      "heat-pumps",
      "maintenance-plans",
    ]);
  });

  it("each service has required fields", () => {
    for (const svc of services) {
      expect(svc.title).toBeTruthy();
      expect(svc.description).toBeTruthy();
      expect(svc.icon).toBeTruthy();
      expect(svc.slug).toBeTruthy();
    }
  });

  it("has exactly four trust pillars", () => {
    expect(trustPillars).toHaveLength(4);
  });

  it("includes all required service areas", () => {
    const towns = serviceAreas.map((t) => t.toLowerCase());
    expect(towns).toContain("huntersville");
    expect(towns).toContain("cornelius");
    expect(towns).toContain("davidson");
    expect(towns).toContain("charlotte");
    expect(towns).toContain("denver");
    expect(towns).toContain("mooresville");
    expect(towns).toContain("troutman");
    expect(towns).toContain("concord");
  });

  it("has at least three testimonials", () => {
    expect(testimonials.length).toBeGreaterThanOrEqual(3);
    for (const t of testimonials) {
      expect(t.quote).toBeTruthy();
      expect(t.name).toBeTruthy();
      expect(t.town).toBeTruthy();
      expect(t.rating).toBe(5);
    }
  });

  it("has at least five FAQs", () => {
    expect(faqs.length).toBeGreaterThanOrEqual(5);
    for (const f of faqs) {
      expect(f.question).toBeTruthy();
      expect(f.answer).toBeTruthy();
    }
  });

  it("exposes nav links", () => {
    expect(navLinks).toEqual([
      { label: "Services", href: "#services" },
      { label: "Why Us", href: "#why-us" },
      { label: "Service Area", href: "#service-area" },
      { label: "FAQ", href: "#faq" },
    ]);
  });
});
