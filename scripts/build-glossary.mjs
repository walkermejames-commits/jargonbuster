import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const glossaryPath = path.join(root, "glossary.js");
const outputDir = path.join(root, "src", "generated");
const glossaryOutputPath = path.join(outputDir, "glossary-data.js");
const reportOutputPath = path.join(outputDir, "glossary-report.js");

const importPattern =
  /^import\s+\{\s*([A-Za-z0-9_$]+)\s*\}\s+from\s+["'](.+?)["'];?\s*$/gm;

function normalizeToArray(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === "string") {
    return value
      .split(/[|,;/]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

function uniqueAliases(term, aliases) {
  return Array.from(
    new Set(
      [term, ...normalizeToArray(aliases)]
        .map((entry) => String(entry ?? "").trim())
        .filter(Boolean)
    )
  );
}

function normalizeTextValue(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return "";
}

function normalizeNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function buildStubDictionary(name) {
  const category = name
    .replace(/Dictionary$/, "")
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .toLowerCase();

  return {
    category,
    terms: []
  };
}

function extractImports(source) {
  return [...source.matchAll(importPattern)].map((match) => ({
    exportName: match[1],
    relativePath: match[2]
  }));
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function loadImportedBindings(imports, report) {
  const bindings = {};

  for (const item of imports) {
    const absolutePath = path.resolve(root, item.relativePath);

    if (!(await fileExists(absolutePath))) {
      bindings[item.exportName] = buildStubDictionary(item.exportName);
      report.missingImports.push({
        exportName: item.exportName,
        path: item.relativePath,
        reason: "Referenced by glossary.js but the file is missing from this folder."
      });
      continue;
    }

    try {
      const module = await import(pathToFileURL(absolutePath).href);

      if (!(item.exportName in module)) {
        bindings[item.exportName] = buildStubDictionary(item.exportName);
        report.invalidImports.push({
          exportName: item.exportName,
          path: item.relativePath,
          reason: `Module loaded, but export "${item.exportName}" was not found.`
        });
        continue;
      }

      bindings[item.exportName] = module[item.exportName];
      report.loadedImports.push({
        exportName: item.exportName,
        path: item.relativePath
      });
    } catch (error) {
      bindings[item.exportName] = buildStubDictionary(item.exportName);
      report.invalidImports.push({
        exportName: item.exportName,
        path: item.relativePath,
        reason: `Module failed to load: ${error.message}`
      });
    }
  }

  return bindings;
}

function evaluateGlossaryModule(source, bindings) {
  const executableSource = source
    .replace(importPattern, "")
    .replace(/\bexport\s+function\b/g, "function");

  const context = vm.createContext({
    console,
    ...bindings
  });

  vm.runInContext(
    `${executableSource}
globalThis.__glossaryExports = {
  getGlossary: typeof getGlossary === "function" ? getGlossary : undefined,
  getSeedDictionary: typeof getSeedDictionary === "function" ? getSeedDictionary : undefined
};`,
    context,
    { timeout: 2000, filename: "glossary.js" }
  );

  return context.__glossaryExports || {};
}

function normalizeEntry(entry, sourceName, report) {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    report.skippedEntries.push({
      source: sourceName,
      reason: "Entry is not an object."
    });
    return null;
  }

  const term = normalizeTextValue(
    entry.term,
    entry.acronym,
    entry.phrase,
    entry.name,
    entry.title,
    entry.label
  );

  if (!term) {
    report.skippedEntries.push({
      source: sourceName,
      reason: "Entry is missing a usable term field."
    });
    return null;
  }

  const shortExplanation = normalizeTextValue(
    entry.short,
    entry.shortExplanation,
    entry.description,
    entry.explanation,
    entry.meaning,
    entry.definition,
    entry.tiny
  );

  const tinyExplanation = normalizeTextValue(
    entry.tiny,
    entry.short,
    entry.shortExplanation,
    shortExplanation
  );

  return {
    term,
    aliases: uniqueAliases(
      term,
      entry.aliases ??
        entry.alias ??
        entry.synonyms ??
        entry.expansions ??
        entry.expansion ??
        entry.altTerms
    ),
    category: normalizeTextValue(entry.category, entry.domain, "general"),
    domain: normalizeTextValue(entry.domain, entry.category, entry.context, "general"),
    tinyExplanation,
    shortExplanation,
    replacementSuggestion: normalizeTextValue(
      entry.replaceWith,
      entry.replacement,
      entry.plainEnglish,
      entry.suggestedReplacement,
      tinyExplanation,
      shortExplanation,
      term
    ),
    ambiguous: Boolean(entry.ambiguous ?? entry.isAmbiguous ?? entry.ambiguity),
    priority: normalizeNumber(entry.priority, 0),
    tags: normalizeToArray(entry.tags ?? entry.tagList),
    contexts: normalizeToArray(entry.contexts ?? entry.context ?? entry.domains)
  };
}

function mergeGlossaries(entries) {
  const merged = new Map();

  for (const entry of entries) {
    const key = entry.term.toLowerCase();
    const existing = merged.get(key);

    if (!existing) {
      merged.set(key, entry);
      continue;
    }

    const winner = entry.priority >= existing.priority ? entry : existing;
    const loser = winner === entry ? existing : entry;

    merged.set(key, {
      ...winner,
      aliases: uniqueAliases(winner.term, [...winner.aliases, ...loser.aliases]),
      tags: Array.from(new Set([...(winner.tags || []), ...(loser.tags || [])])),
      contexts: Array.from(new Set([...(winner.contexts || []), ...(loser.contexts || [])]))
    });
  }

  return Array.from(merged.values()).sort((a, b) => {
    if (b.priority !== a.priority) {
      return b.priority - a.priority;
    }

    return b.term.length - a.term.length;
  });
}

function extractDictionaryEntries(sourceName, dictionary, report) {
  if (!dictionary) {
    return [];
  }

  if (Array.isArray(dictionary)) {
    return dictionary;
  }

  if (Array.isArray(dictionary.terms)) {
    return dictionary.terms;
  }

  if (Array.isArray(dictionary.entries)) {
    return dictionary.entries;
  }

  if (Array.isArray(dictionary.items)) {
    return dictionary.items;
  }

  if (Array.isArray(dictionary.glossary)) {
    return dictionary.glossary;
  }

  report.invalidContainers.push({
    source: sourceName,
    reason: "Dictionary source did not expose a recognised entry array."
  });

  return [];
}

function summarizeSkippedReasons(skippedEntries) {
  const counts = new Map();

  for (const item of skippedEntries) {
    counts.set(item.reason, (counts.get(item.reason) || 0) + 1);
  }

  return Array.from(counts.entries()).map(([reason, count]) => ({ reason, count }));
}

const report = {
  glossaryFile: glossaryPath,
  loadedImports: [],
  missingImports: [],
  invalidImports: [],
  invalidContainers: [],
  skippedEntries: []
};

const glossarySource = await readFile(glossaryPath, "utf8");
const imports = extractImports(glossarySource);
const bindings = await loadImportedBindings(imports, report);
const moduleExports = evaluateGlossaryModule(glossarySource, bindings);

if (typeof moduleExports.getSeedDictionary !== "function") {
  throw new Error("glossary.js did not expose getSeedDictionary().");
}

const seedBundle = moduleExports.getSeedDictionary();
const dictionaries = Array.isArray(seedBundle?.dictionaries) ? seedBundle.dictionaries : [];
const compounds = Array.isArray(seedBundle?.compounds) ? seedBundle.compounds : [];

const discoveredRawEntries = [];

for (const [index, dictionary] of dictionaries.entries()) {
  const sourceName =
    normalizeTextValue(dictionary?.name, dictionary?.category, `dictionary-${index + 1}`) ||
    `dictionary-${index + 1}`;

  const entries = extractDictionaryEntries(sourceName, dictionary, report);

  for (const entry of entries) {
    discoveredRawEntries.push({
      sourceName,
      entry
    });
  }
}

for (const entry of compounds) {
  discoveredRawEntries.push({
    sourceName: "compoundTerms",
    entry
  });
}

const normalizedEntries = discoveredRawEntries
  .map(({ sourceName, entry }) => normalizeEntry(entry, sourceName, report))
  .filter(Boolean);

const mergedTerms = mergeGlossaries(normalizedEntries);
const skippedReasonSummary = summarizeSkippedReasons(report.skippedEntries);

const glossaryData = {
  version: "1.0",
  name: "jargon-buster-glossary",
  extractedFrom: "glossary.js",
  totalImportsReferenced: imports.length,
  importsLoaded: report.loadedImports.length,
  importsMissing: report.missingImports.length,
  rawEntriesDiscovered: discoveredRawEntries.length,
  normalizedEntries: normalizedEntries.length,
  mergedEntries: mergedTerms.length,
  skippedEntries: report.skippedEntries.length,
  skippedReasonSummary,
  missingImports: report.missingImports,
  terms: mergedTerms
};

const glossaryDataModule = `export const glossaryData = ${JSON.stringify(glossaryData, null, 2)};\n`;
const glossaryReportModule = `export const glossaryReport = ${JSON.stringify(
  {
    totalEntriesFoundInGlossaryPipeline: discoveredRawEntries.length,
    totalEntriesNormalized: normalizedEntries.length,
    totalEntriesLoadedIntoApp: mergedTerms.length,
    totalEntriesSkipped: report.skippedEntries.length,
    missingImports: report.missingImports,
    invalidImports: report.invalidImports,
    invalidContainers: report.invalidContainers,
    skippedEntries: report.skippedEntries,
    skippedReasonSummary
  },
  null,
  2
)};\n`;

await mkdir(outputDir, { recursive: true });
await writeFile(glossaryOutputPath, glossaryDataModule, "utf8");
await writeFile(reportOutputPath, glossaryReportModule, "utf8");

console.log(
  JSON.stringify(
    {
      discoveredRawEntries: discoveredRawEntries.length,
      normalizedEntries: normalizedEntries.length,
      mergedEntries: mergedTerms.length,
      skippedEntries: report.skippedEntries.length,
      missingImports: report.missingImports.length
    },
    null,
    2
  )
);
