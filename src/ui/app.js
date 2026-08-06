import { domainOptions } from "../glossary/domain-config.js";
import { buildHighlightedSegments, detectTerms } from "../glossary/matcher.js";
import {
  createCheckNextItems,
  createPlainEnglishRewrite,
  createProbableMeaning
} from "../glossary/rewrite.js";

const examples = [
  {
    label: "Housing",
    domain: "housing",
    text: "We have served a Section 21 notice and may begin possession proceedings if the rent arrears are not resolved before the expiry date."
  },
  {
    label: "Benefits / DWP",
    domain: "benefits",
    text: "Your Universal Credit may be subject to a sanction because you did not meet your claimant commitment. You can request a mandatory reconsideration."
  },
  {
    label: "Legal / Court",
    domain: "legal",
    text: "The court has listed a possession hearing. Any witness statement or defence must be filed and served by the deadline in the order."
  },
  {
    label: "NHS / Medical",
    domain: "medical",
    text: "The differential diagnosis includes infection. Please follow the safety netting advice and seek urgent help if red flag symptoms develop."
  },
  {
    label: "Debt",
    domain: "debt",
    text: "A default notice has been issued. If the arrears are not cleared, the account may be passed to an enforcement agent."
  },
  {
    label: "Council",
    domain: "council",
    text: "The local authority has obtained a liability order for council tax. Recovery action may continue if payment is not arranged."
  },
  {
    label: "Employment",
    domain: "employment",
    text: "You are invited to a disciplinary hearing. The meeting will consider the allegation and whether formal action is appropriate."
  },
  {
    label: "Technology",
    domain: "technology",
    text: "The API gateway is breaching the service level agreement due to high latency. Support will deploy a hotfix after QA signs off."
  }
];

const sampleText = examples[0].text;

function renderHighlights(container, segments, onSelect) {
  container.replaceChildren();

  if (!segments.length) {
    container.textContent = "Detected terms will be highlighted here.";
    return;
  }

  for (const segment of segments) {
    if (segment.type === "text") {
      container.append(document.createTextNode(segment.text));
      continue;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "highlight-chip";
    button.textContent = segment.text;
    button.addEventListener("mouseenter", () => onSelect(segment.detection));
    button.addEventListener("focus", () => onSelect(segment.detection));
    button.addEventListener("click", () => onSelect(segment.detection));
    container.append(button);
  }
}

function renderInspector(container, detection) {
  container.replaceChildren();

  if (!detection) {
    const empty = document.createElement("p");
    empty.className = "panel-empty";
    empty.textContent = "Select a highlighted term to view its explanation and confidence.";
    container.append(empty);
    return;
  }

  const title = document.createElement("h3");
  title.className = "panel-title";
  title.textContent = detection.canonicalTerm;

  const meta = document.createElement("div");
  meta.className = "panel-meta";

  for (const [label, value] of [
    ["Ambiguous", detection.ambiguous ? "Yes" : "No"],
    ["Likely domain", detection.likelyDomain],
    ["Confidence", detection.confidence]
  ]) {
    const item = document.createElement("span");
    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;
    item.append(strong, value);
    meta.append(item);
  }

  const tiny = document.createElement("p");
  const tinyLabel = document.createElement("strong");
  tinyLabel.textContent = "Tiny explanation: ";
  tiny.append(tinyLabel, detection.tinyExplanation || "Not available.");

  const short = document.createElement("p");
  const shortLabel = document.createElement("strong");
  shortLabel.textContent = "Short explanation: ";
  short.append(shortLabel, detection.shortExplanation || "Not available.");

  const ambiguity = document.createElement("p");
  const ambiguityLabel = document.createElement("strong");
  ambiguityLabel.textContent = "Context note: ";
  ambiguity.append(
    ambiguityLabel,
    detection.ambiguous
      ? "This term can mean different things. The meaning shown here is the most likely fit for the current wording and selected domain."
      : "This match is fairly specific in this wording."
  );

  container.append(title, meta, tiny, short, ambiguity);
}

function renderList(container, items) {
  container.replaceChildren();

  for (const item of items) {
    const li = document.createElement("li");
    li.textContent = item;
    container.append(li);
  }
}

function createFieldLabel(text, targetId) {
  const label = document.createElement("label");
  label.className = "field-label";
  label.htmlFor = targetId;
  label.textContent = text;
  return label;
}

function buildCopyText(state) {
  return [
    "Plain-English rewrite:",
    state.rewrite || "No rewrite available.",
    "",
    "What this probably means:",
    state.probableMeaning || "No summary available.",
    "",
    "Things you may want to check next:",
    ...(state.checkNextItems.length ? state.checkNextItems.map((item) => `- ${item}`) : ["- No check items available."]),
    "",
    "JargonBuster explains wording in plain English. It is not legal, medical, financial, or professional advice."
  ].join("\n");
}

export function createApp(root) {
  const state = {
    text: sampleText,
    selectedDomain: "housing",
    detections: [],
    activeDetection: null,
    rewrite: "",
    probableMeaning: "",
    checkNextItems: []
  };

  root.innerHTML = `
    <main class="app-shell">
      <header class="hero">
        <div>
          <p class="eyebrow">Local-first plain English helper</p>
          <h1>JargonBuster</h1>
          <p class="hero-copy">Paste confusing official language from letters, forms, support tickets, or notices and get a calmer explanation.</p>
        </div>
      </header>
      <section class="notice" role="note">
        JargonBuster explains wording in plain English. It is not legal, medical, financial, or professional advice.
      </section>
      <section class="workspace">
        <section class="card examples-card" aria-labelledby="examples-heading">
          <div class="card-heading">
            <h2 id="examples-heading">Try an example</h2>
            <p>Load a realistic sample and switch to a useful domain.</p>
          </div>
          <div class="example-grid" id="example-grid"></div>
        </section>
        <div class="controls">
          <div class="field" id="domain-field"></div>
          <div class="stats" id="stats" aria-live="polite"></div>
        </div>
        <div class="editor-grid">
          <section class="card input-card">
            <div class="card-heading">
              <h2>Original text</h2>
              <p>Paste a letter, notice, email, form extract, or technical message.</p>
            </div>
            <div id="input-field"></div>
            <div class="action-row">
              <button class="primary-action" id="analyse-button" type="button">Bust the jargon</button>
            </div>
          </section>
          <aside class="card inspector-card">
            <div class="card-heading">
              <h2>Term details</h2>
              <p>Hover, focus, or select a highlight.</p>
            </div>
            <div id="inspector"></div>
          </aside>
        </div>
        <section class="card analysis-card">
          <div class="card-heading">
            <h2>Highlighted original text</h2>
            <p>Detected terms are emphasized in the text below.</p>
          </div>
          <div id="highlighted-text" class="highlighted-text" aria-live="polite"></div>
        </section>
        <section class="card output-card">
          <div class="card-heading output-heading">
            <div>
              <h2>Plain-English result</h2>
              <p>Use this as a reading aid alongside the original wording.</p>
            </div>
            <div class="copy-controls">
              <button class="secondary-action" id="copy-button" type="button">Copy plain-English version</button>
              <span class="copy-status" id="copy-status" aria-live="polite"></span>
            </div>
          </div>
          <div class="output-grid">
            <section class="output-section">
              <h3>Plain-English rewrite</h3>
              <div id="rewrite" class="rewrite-output" aria-live="polite"></div>
            </section>
            <section class="output-section">
              <h3>What this probably means</h3>
              <div id="probable-meaning" class="rewrite-output" aria-live="polite"></div>
            </section>
            <section class="output-section">
              <h3>Things you may want to check next</h3>
              <ul id="check-next" class="check-list" aria-live="polite"></ul>
            </section>
          </div>
        </section>
      </section>
    </main>
  `;

  const domainField = root.querySelector("#domain-field");
  const inputField = root.querySelector("#input-field");
  const stats = root.querySelector("#stats");
  const highlightedText = root.querySelector("#highlighted-text");
  const inspector = root.querySelector("#inspector");
  const rewrite = root.querySelector("#rewrite");
  const probableMeaning = root.querySelector("#probable-meaning");
  const checkNext = root.querySelector("#check-next");
  const exampleGrid = root.querySelector("#example-grid");
  const analyseButton = root.querySelector("#analyse-button");
  const copyButton = root.querySelector("#copy-button");
  const copyStatus = root.querySelector("#copy-status");
  const copyFallback = document.createElement("textarea");
  copyFallback.className = "copy-fallback";
  copyFallback.readOnly = true;
  copyFallback.rows = 6;
  copyFallback.hidden = true;
  copyFallback.setAttribute("aria-label", "Plain-English result ready to copy");
  copyButton.setAttribute("aria-describedby", "copy-status");
  copyButton.parentElement.append(copyFallback);

  const domainLabel = createFieldLabel("Domain", "domain-select");
  const domainSelect = document.createElement("select");
  domainSelect.id = "domain-select";
  domainSelect.className = "domain-select";

  for (const option of domainOptions) {
    const element = document.createElement("option");
    element.value = option.value;
    element.textContent = option.label;
    domainSelect.append(element);
  }

  domainSelect.value = state.selectedDomain;
  domainField.append(domainLabel, domainSelect);

  const inputLabel = createFieldLabel("Text to analyse", "source-text");
  const textarea = document.createElement("textarea");
  textarea.id = "source-text";
  textarea.className = "source-text";
  textarea.rows = 10;
  textarea.spellcheck = true;
  textarea.value = state.text;
  inputField.append(inputLabel, textarea);

  for (const example of examples) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "example-button";
    button.textContent = example.label;
    button.addEventListener("click", () => {
      state.text = example.text;
      state.selectedDomain = example.domain;
      textarea.value = state.text;
      domainSelect.value = state.selectedDomain;
      copyStatus.textContent = "";
      syncView();
    });
    exampleGrid.append(button);
  }

  function syncView() {
    state.detections = detectTerms(state.text, state.selectedDomain);
    state.activeDetection = state.detections[0] || null;
    state.rewrite = createPlainEnglishRewrite(state.text, state.detections) || "Your plain-English rewrite will appear here.";
    state.probableMeaning = createProbableMeaning(state.text, state.detections);
    state.checkNextItems = createCheckNextItems(state.detections);

    const segments = buildHighlightedSegments(state.text, state.detections);
    renderHighlights(highlightedText, segments, (detection) => {
      state.activeDetection = detection;
      renderInspector(inspector, state.activeDetection);
    });

    renderInspector(inspector, state.activeDetection);
    rewrite.textContent = state.rewrite;
    probableMeaning.textContent = state.probableMeaning;
    renderList(checkNext, state.checkNextItems);

    const foundCount = state.detections.length;
    const hasInput = state.text.trim().length > 0;
    stats.textContent = !hasInput
      ? "Paste text above, then choose Bust the jargon."
      : foundCount === 0
        ? "No glossary matches found in the current text."
        : `${foundCount} detected ${foundCount === 1 ? "term" : "terms"} in the ${state.selectedDomain} view.`;

    copyButton.disabled = !hasInput;
    copyFallback.hidden = true;
  }

  textarea.addEventListener("input", (event) => {
    state.text = event.target.value;
    copyButton.disabled = true;
    copyFallback.hidden = true;
    copyStatus.textContent = "Analyse the updated text before copying.";
  });

  domainSelect.addEventListener("change", (event) => {
    state.selectedDomain = event.target.value;
    copyStatus.textContent = "";
    syncView();
  });

  analyseButton.addEventListener("click", () => {
    copyStatus.textContent = "";
    syncView();
  });

  copyButton.addEventListener("click", async () => {
    const text = buildCopyText(state);

    try {
      await navigator.clipboard.writeText(text);
      copyFallback.hidden = true;
      copyStatus.textContent = "Copied.";
    } catch {
      copyFallback.value = text;
      copyFallback.hidden = false;
      copyFallback.focus();
      copyFallback.select();
      copyStatus.textContent = "Copy is blocked. The full result is selected below; press Ctrl+C to copy it.";
    }
  });

  syncView();
}
