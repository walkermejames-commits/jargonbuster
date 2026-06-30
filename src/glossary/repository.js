import { glossaryData } from "../generated/glossary-data.js";
import { inferDomain } from "./domain-config.js";

function normalizeAlias(alias) {
  return String(alias || "")
    .trim()
    .toLowerCase();
}

function buildSearchPattern(alias) {
  const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const startsWordy = /[a-z0-9]/i.test(alias[0] || "");
  const endsWordy = /[a-z0-9]/i.test(alias[alias.length - 1] || "");
  const prefix = startsWordy ? "(?<![A-Za-z0-9])" : "";
  const suffix = endsWordy ? "(?![A-Za-z0-9])" : "";
  return new RegExp(`${prefix}${escaped}${suffix}`, "giu");
}

const terms = glossaryData.terms.map((term) => ({
  ...term,
  uiDomain: inferDomain(term)
}));

const aliasEntries = [];

for (const term of terms) {
  for (const alias of term.aliases || []) {
    const normalizedAlias = normalizeAlias(alias);

    if (!normalizedAlias) {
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
