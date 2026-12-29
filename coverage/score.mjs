import { detectTerms } from "../src/glossary/matcher.js";
import { createPlainEnglishRewrite } from "../src/glossary/rewrite.js";
import { letters } from "./letters.mjs";

const norm = s => s.toLowerCase().replace(/[’]/g,"'");
let totExp=0, totCaught=0; const perDomain={}; const allMissed={}; const rows=[];
for (const L of letters) {
  const dets = detectTerms(L.text, L.domain);
  const caughtText = dets.map(d=>norm(d.matchedText));
  const caughtCanon = dets.map(d=>norm(d.canonicalTerm));
  const caught=[], missed=[];
  for (const e of L.expected) {
    const en = norm(e);
    const hit = caughtText.some(c=>c.includes(en)||en.includes(c)) || caughtCanon.some(c=>c.includes(en)||en.includes(c));
    (hit?caught:missed).push(e);
    if(!hit) allMissed[e]=(allMissed[e]||0)+1;
  }
  totExp+=L.expected.length; totCaught+=caught.length;
  perDomain[L.domain] ??= {exp:0,caught:0,letters:0,dets:0};
  perDomain[L.domain].exp+=L.expected.length; perDomain[L.domain].caught+=caught.length;
  perDomain[L.domain].letters++; perDomain[L.domain].dets+=dets.length;
  // acronyms in text (2+ caps) not among detections
  const acronyms=[...new Set((L.text.match(/\b[A-Z]{2,}\b/g)||[]))];
  const missedAcr=acronyms.filter(a=>!caughtText.some(c=>c===a.toLowerCase()));
  rows.push({id:L.id,domain:L.domain,expected:L.expected.length,caught:caught.length,missed,missedAcr,
    detections:dets.map(d=>({m:d.matchedText,canon:d.canonicalTerm,dom:d.likelyDomain,conf:d.confidence,expl:d.tinyExplanation})),
    rewrite:createPlainEnglishRewrite(L.text,dets)});
}
console.log(`OVERALL ${totCaught}/${totExp} = ${(100*totCaught/totExp).toFixed(1)}%`);
for(const [d,v] of Object.entries(perDomain)) console.log(`${d}: ${v.caught}/${v.exp} (${(100*v.caught/v.exp).toFixed(0)}%) letters=${v.letters} detections=${v.dets}`);
console.log("\nPER LETTER");
for(const r of rows) console.log(`${r.id} [${r.domain}] ${r.caught}/${r.expected} missed=[${r.missed.join("; ")}] missedAcronyms=[${r.missedAcr.join(",")}]`);
console.log("\nMISSED TERM FREQUENCY");
for(const [t,c] of Object.entries(allMissed).sort((a,b)=>b[1]-a[1])) console.log(`${c}x ${t}`);
console.log("\nDETECTIONS DETAIL (for misleading-explanation review)");
for(const r of rows){ console.log(`\n## ${r.id}`); for(const d of r.detections) console.log(`- "${d.m}" -> ${d.canon} [${d.dom}/${d.conf}] ${d.expl}`); }
import { writeFileSync } from "node:fs";
writeFileSync(new URL("./results.json",import.meta.url), JSON.stringify(rows,null,1));
