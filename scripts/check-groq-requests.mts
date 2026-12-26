/**
 * Self-check: Groq calls use current models and parse their replies.
 * Run with: node --experimental-strip-types scripts/check-groq-requests.mts
 */
import assert from 'node:assert';
import { processImageWithVision } from '../lib/groq-vision.ts';
import { analyzeDocument } from '../lib/ai-suggestions.ts';

const RETIRED = ['meta-llama/llama-4-scout-17b-16e-instruct', 'llama-3.1-8b-instant'];
process.env.GROQ_API_KEY = 'test';
delete process.env.GROQ_VISION_MODEL;
delete process.env.GROQ_TEXT_MODEL;

let sent: any;
let reply = '';
globalThis.fetch = (async (_url: string, init: RequestInit) => {
  sent = JSON.parse(init.body as string);
  return new Response(JSON.stringify({ choices: [{ message: { content: reply } }] }));
}) as typeof fetch;

reply = '```json\n{"regions":[{"type":"math","content":"E = mc^2"}]}\n```';
const vision = await processImageWithVision('AAAA', 'image/png', 'p', 'notes.png');
assert.equal(vision.success, true);
assert.equal(vision.document!.pages[0].regions[0].content.latex, 'E = mc^2');
assert.ok(!RETIRED.includes(sent.model), `retired model ${sent.model}`);
assert.equal(sent.reasoning_effort, 'none');

process.env.GROQ_VISION_MODEL = 'acme/other-vision';
await processImageWithVision('AAAA', 'image/png', 'p', 'notes.png');
assert.equal(sent.model, 'acme/other-vision');
assert.equal('reasoning_effort' in sent, false);

reply = 'Here you go:\n```json\n{"suggestions":[{"type":"logic_gap","message":"step missing"}]}\n```';
const analysis = await analyzeDocument(vision.document!, 'test');
assert.ok(!RETIRED.includes(sent.model), `retired model ${sent.model}`);
assert.ok(analysis.suggestions.some((s) => s.message === 'step missing'));
console.log('ok');
