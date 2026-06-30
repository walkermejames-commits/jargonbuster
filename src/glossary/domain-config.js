export const domainOptions = [
  { value: "general", label: "General" },
  { value: "medical", label: "Medical" },
  { value: "mental health", label: "Mental Health" },
  { value: "legal", label: "Legal" },
  { value: "financial", label: "Financial" },
  { value: "government", label: "Government" },
  { value: "technology", label: "Technology" }
];

const domainKeywords = {
  general: ["general", "workplace", "product"],
  medical: ["health", "healthcare", "oncology", "hospice", "radiology", "medical", "nhs"],
  "mental health": ["mental", "psychi", "therapy", "wellbeing", "well-being"],
  legal: ["legal", "law", "regulation", "compliance", "policy"],
  financial: ["finance", "financial", "bank", "payment", "tax", "revenue", "budget"],
  government: ["government", "public", "civic", "policy", "postal", "state", "federal"],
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
  ]
};

function normalizeValue(value) {
  return String(value || "").trim().toLowerCase();
}

export function inferDomain(term) {
  const haystack = [
    normalizeValue(term.domain) === "general" ? "" : term.domain,
    normalizeValue(term.category) === "general" ? "" : term.category,
    ...(term.tags || []),
    ...(term.contexts || [])
  ]
    .map(normalizeValue)
    .join(" ");

  for (const option of domainOptions.filter((item) => item.value !== "general")) {
    const keywords = domainKeywords[option.value] || [];
    if (keywords.some((keyword) => haystack.includes(keyword))) {
      return option.value;
    }
  }

  return "general";
}
