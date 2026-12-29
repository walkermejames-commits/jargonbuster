import { describe, expect, it } from "vitest";
import { inferDomain } from "./domain-config.js";
import { buildHighlightedSegments, detectTerms } from "./matcher.js";
import { createCheckNextItems, createPlainEnglishRewrite, createProbableMeaning } from "./rewrite.js";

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

  it("finds realistic terms across each supported domain", () => {
    const examples = [
      ["housing", "A Section 21 notice and rent arrears may lead to possession.", "Section 21 notice"],
      ["benefits", "Universal Credit sanction and mandatory reconsideration.", "mandatory reconsideration"],
      ["legal", "The court hearing requires a witness statement.", "witness statement"],
      ["medical", "A differential diagnosis needs safety netting.", "differential diagnosis"],
      ["debt", "A default notice may lead to enforcement action.", "default notice"],
      ["employment", "A disciplinary hearing may result in dismissal.", "disciplinary hearing"],
      ["council", "A liability order for council tax was issued.", "liability order"],
      ["technology", "The API gateway has high latency and needs a hotfix.", "API gateway"]
    ];

    for (const [domain, text, expectedTerm] of examples) {
      expect(detectTerms(text, domain).some((detection) => detection.canonicalTerm === expectedTerm)).toBe(true);
    }
  });

  it("keeps the longest overlapping match and matches acronyms case-sensitively", () => {
    const overlapDetections = detectTerms("The API gateway uses an API.", "technology");
    const repeatedDetections = detectTerms("QA, then qa and QA.", "technology");

    expect(overlapDetections.map((detection) => detection.matchedText)).toEqual(["API gateway", "API"]);
    // Acronyms match case-sensitively: lowercase "qa" is not QA, just
    // as "Mr Example" is not a mandatory reconsideration (MR).
    expect(repeatedDetections.map((detection) => detection.matchedText)).toEqual(["QA", "QA"]);
  });

  it("does not turn ordinary words into acronym false positives", () => {
    const text =
      "Dear Mr Example, your payment will be reduced. You did not attend, so please contact us about fit notes at the top of this letter.";
    const detections = detectTerms(text, "benefits");
    const matched = detections.map((detection) => detection.matchedText.toLowerCase());

    for (const ordinary of ["mr", "be", "us", "fit", "top", "did not attend"]) {
      expect(matched).not.toContain(ordinary);
    }
    expect(detections.some((detection) => detection.canonicalTerm === "fit note")).toBe(true);
    const rewrite = createPlainEnglishRewrite(text, detections);
    expect(rewrite).not.toContain("cocaine");
    expect(rewrite).not.toContain("quark");
    expect(rewrite).toContain("Dear Mr Example");
  });

  it("finds core UK official-letter terms across domains", () => {
    const examples = [
      ["benefits", "Your Universal Credit and PIP were decided after a Work Capability Assessment.", "Universal Credit"],
      ["benefits", "You have limited capability for work and are in the support group.", "limited capability for work"],
      ["council", "Council tax arrears may lead to a summons at the magistrates' court.", "council tax arrears"],
      ["council", "The Housing Benefit overpayment followed a change of circumstances.", "overpayment"],
      ["housing", "A Notice of Seeking Possession under Section 8, Ground 8 was served.", "Notice of Seeking Possession"],
      ["debt", "Breathing Space under the Debt Respite Scheme pauses enforcement.", "Breathing Space"],
      ["legal", "Enter a plea of not guilty; legal aid and a duty solicitor are available.", "duty solicitor"],
      ["police", "You were in custody, released on police bail, and not charged. The CPS will decide.", "police bail"],
      ["employment", "Redundancy consultation, gross misconduct and Acas were mentioned.", "gross misconduct"],
      ["medical", "Your GP made a referral; you are on the waiting list.", "referral"]
    ];

    for (const [domain, text, expectedTerm] of examples) {
      expect(
        detectTerms(text, domain).some((detection) => detection.canonicalTerm === expectedTerm),
        `${domain}: ${expectedTerm}`
      ).toBe(true);
    }
  });

  it("prefers the same-domain reading of ambiguous terms", () => {
    const council = detectTerms("Our records show council tax arrears of £842.", "council");
    expect(council[0].canonicalTerm).toBe("council tax arrears");
    expect(council[0].tinyExplanation).toContain("council tax");

    const employment = detectTerms("We may offer a settlement agreement.", "employment");
    expect(employment[0].canonicalTerm).toBe("settlement agreement");
    expect(employment[0].shortExplanation).toContain("give up");

    const medical = detectTerms("You were discharged; see the discharge summary.", "medical");
    expect(medical[0].canonicalTerm).toBe("discharge");
    expect(medical[0].tinyExplanation).toContain("leaving hospital");
  });

  it("rewrite substitutes only confident detections and keeps the original in brackets", () => {
    const text = "Your Universal Credit sanction will be reduced.";
    const detections = detectTerms(text, "benefits");
    const rewrite = createPlainEnglishRewrite(text, detections);

    expect(rewrite).toContain("(Universal Credit)");
    expect(rewrite).toContain("(sanction)");

    const lowOnly = createPlainEnglishRewrite("Keep this wording.", [
      {
        start: 5,
        end: 9,
        matchedText: "this",
        canonicalTerm: "this",
        confidence: "low",
        replacementSuggestion: "something else entirely"
      }
    ]);
    expect(lowOnly).toBe("Keep this wording.");
  });

  it("keeps punctuation and untouched text in highlighted segments", () => {
    const text = "The API gateway; API gateway.";
    const segments = buildHighlightedSegments(text, detectTerms(text, "technology"));

    expect(segments.map((segment) => segment.text).join("")).toBe(text);
    expect(segments.filter((segment) => segment.type === "highlight")).toHaveLength(2);
  });

  it("builds cautious summaries and relevant next checks", () => {
    const emptySummary = createProbableMeaning("", []);
    const noMatchSummary = createProbableMeaning("This wording is already plain.", []);
    const housingDetections = detectTerms("A Section 21 notice was served.", "housing");
    const checks = createCheckNextItems(housingDetections);

    expect(emptySummary).toContain("Paste some text");
    expect(noMatchSummary).toContain("No glossary terms");
    expect(createProbableMeaning("A Section 21 notice was served.", housingDetections)).toContain("Section 21 notice");
    expect(checks.some((item) => item.includes("notice type"))).toBe(true);
    expect(new Set(checks).size).toBe(checks.length);
    expect(checks.length).toBeLessThanOrEqual(6);
  });
});

describe("domain inference", () => {
  it.each([
    ["housing", { category: "tenancy", tags: ["housing", "eviction"], contexts: ["landlord"] }],
    ["benefits", { category: "benefits", tags: ["dwp"], contexts: ["universal credit"] }],
    ["council", { category: "council", tags: ["parking"], contexts: ["local authority"] }],
    ["debt", { category: "debt", tags: ["arrears"], contexts: ["creditor"] }],
    ["employment", { category: "employment", tags: ["employer"], contexts: ["disciplinary"] }],
    ["police", { category: "police", tags: ["arrest"], contexts: ["custody"] }],
    ["mental health", { category: "mental", tags: ["therapy"], contexts: ["wellbeing"] }],
    ["legal", { category: "court", tags: ["legal"], contexts: ["hearing"] }],
    ["medical", { category: "clinical", tags: ["nhs"], contexts: ["hospital"] }],
    ["financial", { category: "finance", tags: ["bank"], contexts: ["payment"] }],
    ["government", { category: "government", tags: ["policy"], contexts: ["department"] }],
    ["technology", { category: "software", tags: ["deployment"], contexts: ["API"] }]
  ])("recognises %s", (expectedDomain, term) => {
    expect(inferDomain(term)).toBe(expectedDomain);
  });

  it("does not infer domains from keyword substrings", () => {
    expect(inferDomain({ category: "syntax", tags: [], contexts: [] })).toBe("general");
    expect(inferDomain({ category: "estate", tags: [], contexts: [] })).toBe("general");
  });

  it("prefers an explicit entry domain over keyword inference", () => {
    expect(
      inferDomain({ domain: "council", category: "council", tags: ["housing"], contexts: ["rent"] })
    ).toBe("council");
    expect(
      inferDomain({ domain: "medical", category: "medical", tags: ["benefits"], contexts: [] })
    ).toBe("medical");
  });

  it("recognises a complete multi-word keyword inside a longer phrase", () => {
    expect(inferDomain({ category: "general", tags: [], contexts: ["Universal Credit claim"] })).toBe("benefits");
  });
});
