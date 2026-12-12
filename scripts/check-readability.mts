/**
 * Self-check: syllable heuristic handles silent -e/-ed/-es inflections.
 * Run with: node --experimental-strip-types scripts/check-readability.mts
 */
import assert from 'node:assert';
import { countSyllables } from '../lib/readability-scorer.ts';

const expected: Record<string, number> = {
  make: 1, makes: 1, jumped: 1, played: 1, wanted: 2, needed: 2,
  boxes: 2, races: 2, changes: 2, tables: 2, likes: 1, the: 1,
  people: 2, goes: 1, reading: 2, see: 1, red: 1, bed: 1,
};
for (const [word, n] of Object.entries(expected)) {
  assert.equal(countSyllables(word), n, word);
}
console.log('ok');
