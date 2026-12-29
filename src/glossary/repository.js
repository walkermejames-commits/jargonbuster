import { glossaryData } from "../generated/glossary-data.js";
import { inferDomain } from "./domain-config.js";

// Ordinary English words (and titles) that must never match as glossary
// aliases, whatever the dictionary says. Case-insensitive matching of
// these caused the worst false positives in official letters:
// "be" -> BE (cocaine metabolite), "Mr" -> mandatory reconsideration,
// "us" -> US, "fit" (fit notes) -> seizure, "top" -> quark.
// Phrases are stoplisted too where the ordinary reading is far more
// likely than the jargon one ("did not attend" in a benefits letter
// is not the NHS shorthand DNA).
const STOPLISTED_ALIASES = new Set([
  "a", "am", "an", "and", "are", "as", "at", "be", "been", "being",
  "but", "by", "can", "could", "did", "do", "does", "done", "dr",
  "fit", "for", "from", "go", "had", "has", "have", "he", "her",
  "here", "him", "his", "i", "if", "in", "into", "is", "it", "its",
  "may", "me", "might", "miss", "mr", "mrs", "ms", "must", "my",
  "no", "not", "of", "off", "on", "or", "our", "out", "over",
  "shall", "she", "should", "so", "than", "that", "the", "their",
  "them", "then", "there", "they", "this", "to", "top", "under",
  "up", "us", "was", "we", "were", "will", "with", "would", "you",
  "your", "did not attend"
]);

function normalizeAlias(alias) {
  return String(alias || "")
    .trim()
    .toLowerCase();
}

// An alias written entirely in capitals (PIP, CPS, CCJ, MR, UC, D/C)
// is an acronym and must match case-sensitively: "Mr Example" is not
// a mandatory reconsideration and "be" is not a drug metabolite.
// Mixed-case names (Acas) and ordinary phrases stay case-insensitive
// so sentence-start capitals still match.
export function isAcronymAlias(alias) {
  const value = String(alias || "").trim();
  return (
    value.length >= 2 &&
    /[A-Z]/.test(value) &&
    value === value.toUpperCase() &&
    /^[A-Z0-9][A-Z0-9&/-]*$/.test(value)
  );
}

function buildSearchPattern(alias) {
  const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const startsWordy = /[a-z0-9]/i.test(alias[0] || "");
  const endsWordy = /[a-z0-9]/i.test(alias[alias.length - 1] || "");
  const prefix = startsWordy ? "(?<![A-Za-z0-9])" : "";
  const suffix = endsWordy ? "(?![A-Za-z0-9])" : "";
  const flags = isAcronymAlias(alias) ? "gu" : "giu";
  return new RegExp(`${prefix}${escaped}${suffix}`, flags);
}

const terms = glossaryData.terms.map((term) => ({
  ...term,
  uiDomain: inferDomain(term)
}));

const aliasEntries = [];

for (const term of terms) {
  for (const alias of term.aliases || []) {
    const normalizedAlias = normalizeAlias(alias);

    if (!normalizedAlias || STOPLISTED_ALIASES.has(normalizedAlias)) {
      continue;
    }

    aliasEntries.push({
      alias,
      normalizedAlias,
      pattern: buildSearchPattern(alias),
      term
    });
  }
}

aliasEntries.sort((a, b) => {
  if (b.term.priority !== a.term.priority) {
    return b.term.priority - a.term.priority;
  }

  return b.alias.length - a.alias.length;
});

export function getGlossaryTerms() {
  return terms;
}

export function getAliasEntries() {
  return aliasEntries;
}
