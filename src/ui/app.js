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

const signposting = {
  benefits: [["Citizens Advice", "https://www.citizensadvice.org.uk/benefits/"], ["GOV.UK benefits", "https://www.gov.uk/browse/benefits"]],
  council: [["Citizens Advice", "https://www.citizensadvice.org.uk/housing/council-tax/"], ["Shelter", "https://england.shelter.org.uk/"]],
  housing: [["Shelter", "https://england.shelter.org.uk/housing_advice"], ["Citizens Advice", "https://www.citizensadvice.org.uk/housing/"]],
  debt: [["StepChange", "https://www.stepchange.org/"], ["Citizens Advice debt help", "https://www.citizensadvice.org.uk/debt-and-money/"]],
  employment: [["Acas", "https://www.acas.org.uk/"], ["Citizens Advice work", "https://www.citizensadvice.org.uk/work/"]],
  legal: [["Citizens Advice law and courts", "https://www.citizensadvice.org.uk/law-and-courts/"], ["GOV.UK courts", "https://www.gov.uk/browse/justice/courts-sentencing-tribunals"]],
  police: [["Citizens Advice police", "https://www.citizensadvice.org.uk/law-and-courts/civil-rights/police/"], ["Victim Support", "https://www.victimsupport.org.uk/"]],
  medical: [["NHS conditions and services", "https://www.nhs.uk/"], ["Citizens Advice health", "https://www.citizensadvice.org.uk/health/"]],
  "mental health": [["Mind", "https://www.mind.org.uk/"], ["NHS mental health", "https://www.nhs.uk/mental-health/"]]
};
const defaultSignposting = [["Citizens Advice", "https://www.citizensadvice.org.uk/"]];

const workedExamples = [
  { title: "Benefits sanction", before: "Your Universal Credit may be subject to a sanction because you did not meet your claimant commitment.", after: "Your main low-income benefit may be cut because the DWP thinks you did not do what you agreed in your claimant commitment. You can usually ask them to look at the decision again." },
  { title: "Council tax", before: "The local authority has obtained a liability order for council tax. Recovery action may continue.", after: "The council has a court order saying you owe council tax. They may keep trying to collect the money, for example from wages or benefits." },
  { title: "Housing notice", before: "We have served a Section 21 notice and may begin possession proceedings if the rent arrears are not resolved.", after: "Your landlord has given you a formal notice to leave and may ask a court to evict you if the overdue rent is not sorted out. Check the dates on the original letter." }
];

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
    button.setAttribute("aria-label", `Explain: ${segment.text}`);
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
    <a class="skip-link" href="#source-text">Skip to the text box</a>
    <main class="app-shell">
      <header class="hero">
        <div>
          <p class="eyebrow">Private, on your device. No account. No uploads.</p>
          <h1>JargonBuster</h1>
          <p class="hero-copy"><strong>Paste the confusing bit. We'll translate it.</strong> Official letters from DWP, councils, housing, NHS, debt collectors, courts and employers — explained in plain English, calmly.</p>
          <p class="privacy-line">Your letter never leaves your phone or computer. Nothing you paste is sent anywhere, stored, or used to train anything. Every explanation comes from a written glossary you can check — no AI guessing.</p>
        </div>
        <div class="a11y-toolbar" role="group" aria-label="Reading settings">
          <button class="secondary-action" id="large-text-toggle" type="button" aria-pressed="false">Large text</button>
          <button class="secondary-action" id="contrast-toggle" type="button" aria-pressed="false">High contrast</button>
        </div>
      </header>
      <section class="notice" role="note" aria-label="Important">
        <strong>JargonBuster explains wording — it is not advice.</strong> It cannot tell you what to do, whether a decision is right, or what you are entitled to.
        Always check the original letter for dates, amounts and deadlines, and get free advice (links below your result) before you act.
      </section>
      <section class="card worked-card" aria-labelledby="worked-heading">
        <div class="card-heading"><h2 id="worked-heading">See how it works</h2><p>Three real-style examples. Yours stays private in the same way.</p></div>
        <div class="worked-grid" id="worked-grid"></div>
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
              <button class="secondary-action" id="read-button" type="button">Read result aloud</button>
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
          <div class="signposting" id="signposting" aria-live="polite"></div>
          <p class="report-line">Spotted a wrong or confusing explanation? <a id="report-link" href="mailto:?subject=JargonBuster%20wrong%20explanation">Report it by email</a> — please do not include personal details from your letter, just the term and what looked wrong.</p>
        </section>
      </section>
      <footer class="app-footer">
        <p><strong>Privacy in plain English:</strong> this page works on your device. Text you paste is not uploaded, not saved, and not shared. If you install it, it can work offline. Closing the page clears what you pasted.</p>
      </footer>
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
  const readButton = root.querySelector("#read-button");
  const signpostingBox = root.querySelector("#signposting");
  const reportLink = root.querySelector("#report-link");
  const workedGrid = root.querySelector("#worked-grid");
  const largeTextToggle = root.querySelector("#large-text-toggle");
  const contrastToggle = root.querySelector("#contrast-toggle");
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

  for (const ex of workedExamples) {
    const article = document.createElement("article");
    article.className = "worked-example";
    const h = document.createElement("h3"); h.textContent = ex.title;
    const b = document.createElement("p"); b.className = "worked-before";
    const bl = document.createElement("strong"); bl.textContent = "Letter says: "; b.append(bl, ex.before);
    const a = document.createElement("p"); a.className = "worked-after";
    const al = document.createElement("strong"); al.textContent = "In plain English: "; a.append(al, ex.after);
    article.append(h, b, a);
    workedGrid.append(article);
  }

  function bindToggle(button, className) {
    button.addEventListener("click", () => {
      const on = document.documentElement.classList.toggle(className);
      button.setAttribute("aria-pressed", String(on));
    });
  }
  bindToggle(largeTextToggle, "large-text");
  bindToggle(contrastToggle, "high-contrast");

  readButton.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) { copyStatus.textContent = "Read-aloud is not available in this browser."; return; }
    if (window.speechSynthesis.speaking) { window.speechSynthesis.cancel(); readButton.textContent = "Read result aloud"; return; }
    const utterance = new SpeechSynthesisUtterance(
      `Plain-English rewrite. ${state.rewrite} What this probably means. ${state.probableMeaning} Always check the original letter for dates, amounts and deadlines.`
    );
    utterance.lang = "en-GB";
    utterance.rate = 0.95;
    utterance.onend = () => { readButton.textContent = "Read result aloud"; };
    readButton.textContent = "Stop reading";
    window.speechSynthesis.speak(utterance);
  });

  function renderSignposting() {
    const links = signposting[state.selectedDomain] || defaultSignposting;
    signpostingBox.replaceChildren();
    const h = document.createElement("h3"); h.textContent = "Free help with this kind of letter";
    const p = document.createElement("p");
    p.append("JargonBuster explains wording, not what to do. For advice: ");
    links.forEach(([label, url], i) => {
      const a = document.createElement("a");
      a.href = url; a.textContent = label; a.rel = "noopener noreferrer"; a.target = "_blank";
      p.append(a, i < links.length - 1 ? " · " : ".");
    });
    signpostingBox.append(h, p);
    const term = state.activeDetection ? state.activeDetection.canonicalTerm : "";
    reportLink.href = `mailto:?subject=${encodeURIComponent("JargonBuster wrong explanation" + (term ? `: ${term}` : ""))}&body=${encodeURIComponent("Term: " + term + "\nWhat looked wrong (no personal details please): ")}`;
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
    renderSignposting();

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
