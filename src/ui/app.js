import { domainOptions } from "../glossary/domain-config.js";
import { buildHighlightedSegments, detectTerms } from "../glossary/matcher.js";
import { createPlainEnglishRewrite } from "../glossary/rewrite.js";

const sampleText =
  "Please deploy to prod after QA signs off. The API gateway should reduce latency, but the stakeholder group still wants alignment on the MVP scope.";

function renderHighlights(container, segments, onSelect) {
  container.replaceChildren();

  if (!segments.length) {
    container.textContent = "";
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
  meta.innerHTML = `
    <span><strong>Ambiguous:</strong> ${detection.ambiguous ? "Yes" : "No"}</span>
    <span><strong>Likely domain:</strong> ${detection.likelyDomain}</span>
    <span><strong>Confidence:</strong> ${detection.confidence}</span>
  `;

  const tiny = document.createElement("p");
  tiny.innerHTML = `<strong>Tiny explanation:</strong> ${detection.tinyExplanation || "Not available."}`;

  const short = document.createElement("p");
  short.innerHTML = `<strong>Short explanation:</strong> ${detection.shortExplanation || "Not available."}`;

  const ambiguity = document.createElement("p");
  ambiguity.innerHTML = detection.ambiguous
    ? "<strong>Context note:</strong> This term can mean different things. The meaning shown here is the most likely fit for the current wording and selected domain."
    : "<strong>Context note:</strong> This match is fairly specific in this wording.";

  container.append(title, meta, tiny, short, ambiguity);
}

function createFieldLabel(text, targetId) {
  const label = document.createElement("label");
  label.className = "field-label";
  label.htmlFor = targetId;
  label.textContent = text;
  return label;
}

export function createApp(root) {
  const state = {
    text: sampleText,
    selectedDomain: "general",
    detections: [],
    activeDetection: null
  };

  root.innerHTML = `
    <main class="app-shell">
      <header class="hero">
        <div>
          <div class="brandline">
            <span class="duck-mark" aria-hidden="true">D</span>
            <p class="eyebrow">James Ventures / The Workshop</p>
          </div>
          <h1>Jargon Buster</h1>
          <p class="hero-copy">Paste difficult language, detect jargon and acronyms, and see a calmer plain-English version underneath.</p>
        </div>
      </header>
      <section class="workspace">
        <div class="controls">
          <div class="field" id="domain-field"></div>
          <div class="stats" id="stats" aria-live="polite"></div>
        </div>
        <div class="editor-grid">
          <section class="card input-card">
            <div class="card-heading">
              <h2>Original text</h2>
              <p>Type or paste content here.</p>
            </div>
            <div id="input-field"></div>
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
        <section class="card rewrite-card">
          <div class="card-heading">
            <h2>Plain-English rewrite</h2>
            <p>This aims to simplify the whole wording, not just swap single terms.</p>
          </div>
          <div id="rewrite" class="rewrite-output" aria-live="polite"></div>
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

  function syncView() {
    state.detections = detectTerms(state.text, state.selectedDomain);
    state.activeDetection = state.detections[0] || null;

    const segments = buildHighlightedSegments(state.text, state.detections);
    renderHighlights(highlightedText, segments, (detection) => {
      state.activeDetection = detection;
      renderInspector(inspector, state.activeDetection);
    });

    renderInspector(inspector, state.activeDetection);
    rewrite.textContent = createPlainEnglishRewrite(state.text, state.detections) || "Your plain-English rewrite will appear here.";

    const foundCount = state.detections.length;
    stats.textContent =
      foundCount === 0
        ? "No glossary matches found in the current text."
        : `${foundCount} detected ${foundCount === 1 ? "term" : "terms"} in the ${state.selectedDomain} view.`;
  }

  textarea.addEventListener("input", (event) => {
    state.text = event.target.value;
    syncView();
  });

  domainSelect.addEventListener("change", (event) => {
    state.selectedDomain = event.target.value;
    syncView();
  });

  syncView();
}
