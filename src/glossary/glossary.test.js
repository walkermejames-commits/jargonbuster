import { describe, expect, it } from "vitest";
import { inferDomain } from "./domain-config.js";
import { detectTerms } from "./matcher.js";
import { createPlainEnglishRewrite } from "./rewrite.js";

describe("glossary matching", () => {
  it("detectTerms finds a known term", () => {
    const detections = detectTerms("The API gateway has high latency.", "technology");

    expect(detections.some((detection) => detection.canonicalTerm === "API gateway")).toBe(true);
  });

  it("createPlainEnglishRewrite replaces a detected term", () => {
    const text = "Please deploy to prod after QA signs off.";
    const detections = detectTerms(text, "technology");
    const rewrite = createPlainEnglishRewrite(text, detections);

    expect(rewrite).toContain("publish the live version");
    expect(rewrite).toContain("testing approves it");
  });

  it("ambiguous terms return a confidence label", () => {
    const detections = detectTerms("The stakeholder wants alignment.", "general");
    const ambiguous = detections.find((detection) => detection.ambiguous);

    expect(ambiguous).toBeDefined();
    expect(["low", "medium", "high"]).toContain(ambiguous.confidence);
  });

  it("empty input does not crash", () => {
    const detections = detectTerms("", "general");

    expect(detections).toEqual([]);
    expect(createPlainEnglishRewrite("", detections)).toBe("");
  });
});

describe("domain inference", () => {
  it.each([
    ["housing", { category: "tenancy", tags: ["housing", "eviction"], contexts: ["landlord"] }],
    ["benefits", { category: "benefits", tags: ["dwp"], contexts: ["universal credit"] }],
    ["legal", { category: "court", tags: ["legal"], contexts: ["hearing"] }],
    ["medical", { category: "clinical", tags: ["nhs"], contexts: ["hospital"] }],
    ["technology", { category: "software", tags: ["deployment"], contexts: ["API"] }]
  ])("recognises %s", (expectedDomain, term) => {
    expect(inferDomain(term)).toBe(expectedDomain);
  });
});
