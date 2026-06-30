# Jargon Buster

Jargon Buster is a local-first Vite app for pasting difficult text, detecting jargon or acronyms, and producing a plainer English rewrite.

## What it does

- Detects glossary terms across workplace, medical, mental health, legal, government, postal, academic, and technology dictionaries.
- Highlights matched terms in the original text.
- Shows short explanations, ambiguity status, likely domain, and confidence.
- Produces a rule-based plain-English rewrite from the detected terms.

## Getting started

```bash
npm install
npm run dev
```

The dev command regenerates the glossary data before starting Vite.

## Build

```bash
npm run build
```

The build runs `scripts/build-glossary.mjs`, writes generated glossary files into `src/generated/`, and then creates the production bundle in `dist/`.

## Project structure

- `src/ui/app.js` - browser UI and interaction state.
- `src/glossary/` - matching, domain inference, and rewrite logic.
- `src/generated/` - generated glossary data consumed by the app.
- `scripts/build-glossary.mjs` - glossary extraction and normalization pipeline.
- `*-dictionary.js` and `glossary.js` - source dictionaries.

## Current status

This is a working prototype. The production build passes and the glossary pipeline currently loads 742 merged terms from 819 discovered source entries.
