export const domainOptions = [
  { value: "housing", label: "Housing" },
  { value: "benefits", label: "Benefits / DWP" },
  { value: "council", label: "Council" },
  { value: "debt", label: "Debt" },
  { value: "employment", label: "Employment" },
  { value: "police", label: "Police" },
  { value: "medical", label: "Medical" },
  { value: "mental health", label: "Mental Health" },
  { value: "legal", label: "Legal" },
  { value: "financial", label: "Financial" },
  { value: "government", label: "Government" },
  { value: "technology", label: "Technology" },
  { value: "general", label: "General" }
];

const domainKeywords = {
  housing: [
    "housing",
    "tenancy",
    "tenant",
    "landlord",
    "rent",
    "eviction",
    "section 21",
    "section 8",
    "homeless",
    "disrepair",
    "possession"
  ],
  benefits: [
    "benefit",
    "benefits",
    "dwp",
    "universal credit",
    "uc",
    "pip",
    "esa",
    "sanction",
    "mandatory reconsideration",
    "work capability",
    "claimant"
  ],
  council: [
    "council",
    "local authority",
    "parking",
    "planning",
    "council tax",
    "blue badge",
    "housing benefit",
    "local government"
  ],
  debt: [
    "debt",
    "arrears",
    "creditor",
    "bailiff",
    "enforcement",
    "default",
    "ccj",
    "collection",
    "repayment",
    "liability"
  ],
  employment: [
    "employment",
    "employer",
    "employee",
    "workplace",
    "disciplinary",
    "grievance",
    "redundancy",
    "dismissal",
    "suspension",
    "contract"
  ],
  police: [
    "police",
    "crime",
    "arrest",
    "caution",
    "bail",
    "custody",
    "statement",
    "investigation",
    "charge",
    "officer"
  ],
  medical: ["health", "healthcare", "oncology", "hospice", "radiology", "medical", "nhs", "clinical", "hospital", "patient"],
  "mental health": ["mental", "psychi", "therapy", "wellbeing", "well-being"],
  legal: ["legal", "law", "court", "tribunal", "solicitor", "hearing", "claim", "defence", "order", "regulation", "compliance"],
  financial: ["finance", "financial", "bank", "payment", "tax", "revenue", "budget", "money"],
  government: ["government", "public", "civic", "policy", "postal", "state", "federal", "department", "official"],
  technology: [
    "software",
    "developer",
    "git",
    "web",
    "deployment",
    "container",
    "infrastructure",
    "security",
    "data",
    "performance",
    "coding",
    "testing",
    "automation"
  ],
  general: ["general", "workplace", "product"]
};

const inferenceOrder = [
  "housing",
  "benefits",
  "council",
  "debt",
  "employment",
  "police",
  "mental health",
  "medical",
  "legal",
  "financial",
  "government",
  "technology"
];

function normalizeValue(value) {
  return String(value || "").trim().toLowerCase();
}

function matchesKeyword(text, keyword) {
  const normalizedText = normalizeValue(text);
  const normalizedKeyword = normalizeValue(keyword);

  if (!normalizedKeyword) {
    return false;
  }

  const pattern = normalizedKeyword
    .split(/\s+/)
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("\\s+");

  return new RegExp(`(^|[^a-z0-9])${pattern}(?=$|[^a-z0-9])`, "i").test(normalizedText);
}

export function inferDomain(term) {
  // An explicit, recognised domain on the entry wins. Keyword
  // inference over tags/contexts mislabels cross-domain terms
  // (Housing Benefit -> housing, creditor -> council, referral ->
  // benefits), which then distorts same-domain scoring.
  const explicitDomain = normalizeValue(term.domain);
  if (explicitDomain !== "general" && domainOptions.some((option) => option.value === explicitDomain)) {
    return explicitDomain;
  }

  const haystack = [
    normalizeValue(term.domain) === "general" ? "" : term.domain,
    normalizeValue(term.category) === "general" ? "" : term.category,
    ...(term.tags || []),
    ...(term.contexts || [])
  ]
    .map(normalizeValue)
    .join(" ");

  for (const domain of inferenceOrder) {
    const keywords = domainKeywords[domain] || [];
    if (keywords.some((keyword) => matchesKeyword(haystack, keyword))) {
      return domain;
    }
  }

  return "general";
}
