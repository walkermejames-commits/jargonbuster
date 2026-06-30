import { getAliasEntries } from "./repository.js";

function normalizeText(value) {
  return String(value || "").toLowerCase();
}

function tokenize(value) {
  return normalizeText(value)
    .split(/[^a-z0-9]+/i)
    .filter(Boolean);
}

function overlaps(range, occupied) {
  return occupied.some((item) => range.start < item.end && range.end > item.start);
}

function scoreCandidate({ term, selectedDomain, contextWindow }) {
  let score = 1;
  const contextText = normalizeText(contextWindow);
  const contextTokens = new Set(tokenize(contextWindow));

  if (term.uiDomain === selectedDomain) {
    score += 2;
  }

  if (selectedDomain === "general") {
    score += 0.5;
  }

  for (const context of term.contexts || []) {
    if (contextText.includes(normalizeText(context))) {
      score += 1.5;
    }
  }

  for (const tag of term.tags || []) {
    if (contextTokens.has(normalizeText(tag))) {
      score += 1;
    }
  }

  if (term.ambiguous) {
    score -= 0.75;
  }

  if ((term.aliases || []).length > 1) {
    score += 0.25;
  }

  return score;
}

function buildConfidenceLabel(score, ambiguous) {
  if (!ambiguous && score >= 3.5) {
    return "high";
  }

  if (score >= 2.25) {
    return "medium";
  }

  return "low";
}

export function detectTerms(text, selectedDomain) {
  const input = String(text || "");
  const occupied = [];
  const candidates = [];
  const entries = getAliasEntries();

  for (const entry of entries) {
    entry.pattern.lastIndex = 0;
    let match;

    while ((match = entry.pattern.exec(input)) !== null) {
      const start = match.index;
      const end = start + match[0].length;

      const contextWindow = input.slice(Math.max(0, start - 80), Math.min(input.length, end + 80));
      const score = scoreCandidate({
        term: entry.term,
        selectedDomain,
        contextWindow
      });

      const ambiguous = entry.term.ambiguous;
      const confidence = buildConfidenceLabel(score, ambiguous);

      const record = {
        id: `${entry.term.term}-${start}-${end}`,
        start,
        end,
        matchedText: match[0],
        canonicalTerm: entry.term.term,
        tinyExplanation: entry.term.tinyExplanation,
        shortExplanation: entry.term.shortExplanation,
        ambiguous,
        likelyDomain: entry.term.uiDomain,
        confidence,
        replacementSuggestion: entry.term.replacementSuggestion,
        score,
        contexts: entry.term.contexts || [],
        aliases: entry.term.aliases || []
      };

      candidates.push(record);
    }
  }

  const detections = [];
  const rankedCandidates = candidates.sort((a, b) => {
    const lengthDifference = b.matchedText.length - a.matchedText.length;

    if (lengthDifference !== 0) {
      return lengthDifference;
    }

    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return a.start - b.start;
  });

  for (const candidate of rankedCandidates) {
    if (overlaps(candidate, occupied)) {
      continue;
    }

    occupied.push({ start: candidate.start, end: candidate.end });
    detections.push(candidate);
  }

  return detections.sort((a, b) => a.start - b.start);
}

export function buildHighlightedSegments(text, detections) {
  const segments = [];
  let cursor = 0;

  for (const detection of detections) {
    if (detection.start > cursor) {
      segments.push({
        type: "text",
        text: text.slice(cursor, detection.start)
      });
    }

    segments.push({
      type: "highlight",
      text: text.slice(detection.start, detection.end),
      detection
    });

    cursor = detection.end;
  }

  if (cursor < text.length) {
    segments.push({
      type: "text",
      text: text.slice(cursor)
    });
  }

  return segments;
}
