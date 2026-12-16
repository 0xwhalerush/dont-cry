// Dont Cry — Savant verification layer.
//
// Every debt application on the platform (story + document excerpts) is packed
// into ONE prompt and sent to SubQ Savant's 4M-token context. Because Savant
// sees ALL applications at once, it can catch what per-application checks
// cannot: the same invoice submitted twice under different stories, duplicate
// farmers, and claims that contradict their own documents.
//
// Usage:
//   node src/verify.mjs --dry-run   # write output/prompt.txt, no API call
//   node src/verify.mjs             # real run -> output/verification.json
// Key comes from SUBQ_API_KEY in .env (never commit .env).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const envPath = resolve(ROOT, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const data = JSON.parse(readFileSync(resolve(ROOT, 'data/applications.json'), 'utf8'));

const header = `You are the trust and safety analyst for Dont Cry, an app where donors swipe through verified debt profiles and pay off a stranger's debt directly to the creditor. Below are ALL applications currently on the platform, with each applicant's story and document excerpts. You see every application at once in a single context — use that.

Your job:
1. For each application, judge: is the story consistent with its own documents? Is the debt the kind donors should fund (medical, education, work tools, small business) or consumptive?
2. Across ALL applications, find duplicates and fraud patterns: same invoice or document reused, same person applying twice with different stories, amounts or identities that collide.
3. Every flag MUST cite an exact verbatim quote from the documents or story. No quote = no flag.
4. Give each application a trust score 0-100 and a verdict: "verified", "review", or "rejected".

Reply with ONLY valid JSON, no markdown fences, in this shape:
{"summary":"one sentence about the whole batch","applications":[{"id":"app-001","trust_score":0,"verdict":"verified|review|rejected","reasons":["short reason"],"flags":[{"type":"duplicate|inconsistent|consumptive|missing-docs","detail":"what is wrong","quote":"exact verbatim quote"}]}],"cross_application_findings":[{"detail":"pattern across applications","quote_a":"exact quote","source_a":"app id","quote_b":"exact quote","source_b":"app id"}]}

ALL APPLICATIONS:
`;

const corpus = data.applications.map((a) => `
===== APPLICATION ${a.id}: ${a.name}, ${a.age}, ${a.city}, ${a.job} =====
Category: ${a.category}
Amount: $${a.amount_usd.toLocaleString('en-US')} owed to ${a.creditor}
Story: ${a.story}
Documents:
${a.documents.map((d) => `- ${d}`).join('\n')}
===== END ${a.id} =====`).join('\n');

const prompt = header + corpus;
mkdirSync(resolve(ROOT, 'output'), { recursive: true });
writeFileSync(resolve(ROOT, 'output/prompt.txt'), prompt);
console.log(`Packed ${data.applications.length} applications into one prompt (${prompt.length} chars, ~${Math.ceil(prompt.length / 4)} tokens).`);

if (process.argv.includes('--dry-run')) {
  console.log('Dry run OK: output/prompt.txt written, no API call made.');
  process.exit(0);
}

const apiKey = process.env.SUBQ_API_KEY;
if (!apiKey) { console.error('SUBQ_API_KEY is not set. Put a fresh key in .env (see .env.example) — never commit it.'); process.exit(1); }

const res = await fetch('https://api.subq.ai/v1/chat/completions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
  body: JSON.stringify({
    model: process.env.SUBQ_MODEL || 'subq-savant-latest',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 16000,
  }),
});
const text = await res.text();
if (!res.ok) { console.error(`SubQ API ${res.status}: ${text.slice(0, 300)}`); process.exit(1); }
const out = JSON.parse(text);
const raw = out.choices?.[0]?.message?.content ?? '';
writeFileSync(resolve(ROOT, 'output/verification.raw.txt'), raw);
try {
  const report = JSON.parse(raw.replace(/^```json\s*|\s*```$/g, ''));
  report.usage = out.usage;
  report.model = out.model;
  writeFileSync(resolve(ROOT, 'output/verification.json'), JSON.stringify(report, null, 2));
  console.log('OK: output/verification.json written.');
  for (const a of report.applications) console.log(`  ${a.id}: ${a.verdict} (trust ${a.trust_score})`);
} catch {
  console.error('Warning: Model reply was not valid JSON. Raw reply saved to output/verification.raw.txt');
  process.exit(1);
}
