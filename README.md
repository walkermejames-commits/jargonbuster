# JargonBuster

JargonBuster is a local-first web app that helps people understand confusing official language. It is designed for wording from housing associations, councils, courts, DWP/benefits, NHS or medical letters, debt collectors, employers, police paperwork, and technical services.

It explains wording in plain English. It is not legal, medical, financial, or professional advice.

## What It Does

- Lets someone paste confusing text into a textarea.
- Detects glossary terms and acronyms from a local dictionary.
- Highlights detected terms in the original text.
- Shows term details, likely domain, ambiguity, and confidence.
- Produces a plain-English rewrite.
- Adds a cautious "what this probably means" summary.
- Suggests things the reader may want to check next.
- Provides example buttons for Housing, Benefits / DWP, Legal / Court, NHS / Medical, Debt, Council, Employment, and Technology.
- Copies the plain-English result to the clipboard.

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

The dev command regenerates the glossary data before starting Vite.

## Build

```bash
npm run build
```

The build runs `scripts/build-glossary.mjs`, writes generated glossary files into `src/generated/`, and creates the production bundle in `dist/`.

## Test

```bash
npm run test:run
```

For watch mode:

```bash
npm test
```

## Add New Dictionary Terms

The app stays offline-first by using local dictionary files.

1. Add or update terms in `glossary.js`, `uk-official-letters-dictionary.js` (UK benefits/council/housing/debt/court/police/employment/NHS terms — the file to extend with new term databases), or one of the other `*-dictionary.js` files. Acronym aliases (PIP, CPS) match case-sensitively; never add aliases that are ordinary English words (be, us, fit, top, mr). The academia-*, US healthcare, postal-* and logistics dictionaries are deliberately not loaded by default — they caused false positives in official letters.
2. Include a clear `term`, useful `aliases`, a short explanation, and a `replaceWith` plain-English suggestion.
3. Add `tags`, `contexts`, `category`, `domain`, `ambiguous`, and `priority` where helpful.
4. Run `npm run prepare:glossary` or `npm run build`.
5. Check the generated report in `src/generated/glossary-report.js`.
6. Add or update tests when the term supports a new behavior.

Example term shape:

```js
{
  term: "mandatory reconsideration",
  aliases: ["MR"],
  category: "benefits",
  domain: "benefits",
  tiny: "ask DWP to look again at a benefit decision",
  short: "A request for DWP to review a benefits decision before an appeal.",
  replaceWith: "ask DWP to look at the decision again",
  tags: ["benefits", "dwp", "appeal"],
  contexts: ["universal credit", "pip"],
  ambiguous: false,
  priority: 9
}
```

## Project Structure

- `index.html` - Vite HTML entry point.
- `src/main.js` - app bootstrap.
- `src/ui/app.js` - UI state, examples, copy behavior, and rendering.
- `src/styles.css` - app styling.
- `src/glossary/` - domain inference, matching, repository, rewrite, and tests.
- `src/generated/` - generated glossary data used by the browser app.
- `scripts/build-glossary.mjs` - glossary extraction and normalization pipeline.
- `glossary.js` and `*-dictionary.js` - source dictionaries.

## Current Status

This is a working Vite MVP. The production build passes, tests pass, and the glossary pipeline loads local terms into generated browser data.

## Current Limitations

- The rewrite is rule-based and can sound awkward.
- Confidence is heuristic, not a guarantee.
- The dictionary is useful but not comprehensive.
- The app does not understand full legal, medical, financial, or professional context.
- It does not store documents, create accounts, or call paid APIs.
- Generated glossary data is bundled into the client, so very large dictionaries will increase bundle size.

## Roadmap

- Expand the support dictionary across housing, benefits, debt, employment, council, police, and court paperwork.
- Add better phrase-level rewriting and sentence cleanup.
- Add import/export or print-friendly output.
- Add more accessibility testing.
- Add optional user-controlled AI assistance later, without breaking the offline dictionary mode.
- Add end-to-end browser tests for the main workflow.
