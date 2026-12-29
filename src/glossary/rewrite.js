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
  const substituted = new Set();

  for (const detection of detections) {
    rewritten += text.slice(cursor, detection.start);

    // Rewrite safety: only high/medium-confidence detections are
    // substituted. Low-confidence matches keep the original wording
    // rather than risk inserting a wrong explanation into the letter.
    if (detection.confidence === "low" || !detection.replacementSuggestion) {
      rewritten += detection.matchedText;
    } else if (substituted.has(detection.canonicalTerm)) {
      rewritten += detection.replacementSuggestion;
    } else {
      // First use keeps the original term in brackets so the reader
      // can match the plain English back to the letter.
      substituted.add(detection.canonicalTerm);
      rewritten += `${detection.replacementSuggestion} (${detection.matchedText})`;
    }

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

export function createProbableMeaning(text, detections) {
  const input = String(text || "").trim();

  if (!input) {
    return "Paste some text to see a cautious plain-English summary.";
  }

  if (!detections.length) {
    return "No glossary terms were detected. The wording may already be fairly plain, or the dictionary may not include this topic yet.";
  }

  const importantTerms = detections
    .slice(0, 5)
    .map((detection) => detection.canonicalTerm)
    .join(", ");

  const lowConfidenceCount = detections.filter((detection) => detection.confidence === "low").length;
  const caution =
    lowConfidenceCount > 0
      ? " Some matches are low confidence, so check the original wording carefully."
      : "";

  return `This probably concerns ${importantTerms}. The plain-English version is a guide to the wording, not a decision about what you should do.${caution}`;
}

export function createCheckNextItems(detections) {
  if (!detections.length) {
    return [
      "Check whether any dates, deadlines, reference numbers, payment amounts, or contact details are hidden elsewhere in the letter.",
      "If the message could affect your home, health, money, job, immigration status, or court position, consider getting qualified help."
    ];
  }

  const items = [
    "Check any deadlines, dates, reference numbers, amounts, names, and contact details against the original letter.",
    "Look for what the sender is asking you to do next, and whether they give a way to challenge, appeal, reply, or ask for more information."
  ];

  const domains = new Set(detections.map((detection) => detection.likelyDomain));

  if (domains.has("housing")) {
    items.push("For housing wording, check the notice type, tenancy address, landlord details, and any court or possession dates.");
  }

  if (domains.has("benefits")) {
    items.push("For benefits wording, check the benefit name, decision date, appeal or mandatory reconsideration deadline, and any evidence requested.");
  }

  if (domains.has("legal")) {
    items.push("For legal wording, check whether there is a court deadline, hearing date, claim number, order, or requirement to respond.");
  }

  if (domains.has("medical") || domains.has("mental health")) {
    items.push("For health wording, check who wrote it, any follow-up plan, warning signs, medication changes, and how to get urgent help if symptoms worsen.");
  }

  if (domains.has("debt") || domains.has("financial")) {
    items.push("For money or debt wording, check the amount, creditor, account reference, deadline, fees, and whether the letter explains how to dispute it.");
  }

  if (domains.has("employment")) {
    items.push("For employment wording, check meeting dates, allegations, policy names, possible outcomes, and whether you can bring someone with you.");
  }

  if (domains.has("police")) {
    items.push("For police wording, check the date, station or officer details, bail or release conditions, and whether a reply or attendance is required.");
  }

  if (domains.has("technology")) {
    items.push("For technical wording, check the service affected, account or ticket reference, deadline, risk, and who to contact if access is blocked.");
  }

  items.push("This tool explains wording only. For decisions or rights, use the original document and ask a qualified adviser when the issue is important.");

  return Array.from(new Set(items)).slice(0, 6);
}
