const rewriteOpeners = [
  ["please note that", ""],
  ["it should be noted that", ""],
  ["in order to", "to"],
  ["at this point in time", "now"],
  ["with regard to", "about"]
];

function cleanSpacing(value) {
  return value
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .trim();
}

function applySentenceCleanup(sentence) {
  let rewritten = sentence;

  for (const [from, to] of rewriteOpeners) {
    const pattern = new RegExp(`\\b${from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi");
    rewritten = rewritten.replace(pattern, to);
  }

  rewritten = rewritten
    .replace(/\butili[sz]e\b/gi, "use")
    .replace(/\bleverage\b/gi, "use")
    .replace(/\bcommence\b/gi, "start")
    .replace(/\bterminate\b/gi, "end");

  return cleanSpacing(rewritten);
}

function replaceDetections(text, detections) {
  let cursor = 0;
  let rewritten = "";

  for (const detection of detections) {
    rewritten += text.slice(cursor, detection.start);
    rewritten += detection.replacementSuggestion || detection.matchedText;
    cursor = detection.end;
  }

  rewritten += text.slice(cursor);
  return rewritten;
}

function splitSentences(text) {
  return text.match(/[^.!?]+[.!?]*/g) || [text];
}

export function createPlainEnglishRewrite(text, detections) {
  const input = String(text || "").trim();

  if (!input) {
    return "";
  }

  if (!detections.length) {
    return applySentenceCleanup(input);
  }

  const rewritten = replaceDetections(input, detections);
  const sentences = splitSentences(rewritten)
    .map((sentence) => applySentenceCleanup(sentence))
    .filter(Boolean);

  return sentences.join(" ");
}
