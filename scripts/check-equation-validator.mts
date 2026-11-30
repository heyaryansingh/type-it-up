/**
 * Self-check: \sum/\int limits and \sqrt[n] are valid; \\{ after a line break is a real brace.
 * Run with: node --experimental-strip-types scripts/check-equation-validator.mts
 */
import assert from 'node:assert';
import { validateEquation } from '../lib/equation-validator.ts';

const valid = (s: string) => validateEquation(s).isValid;

assert.ok(valid(String.raw`\sum_{i=1}^n i`));
assert.ok(valid(String.raw`\int_0^1 x \, dx`));
assert.ok(valid(String.raw`x_1^2`));
assert.ok(!valid(String.raw`x^2^3`));
assert.ok(valid(String.raw`\sqrt[3]{x}`));
assert.ok(!valid(String.raw`\sqrt x`));
assert.ok(valid(String.raw`\{ a \}`));
assert.ok(valid(String.raw`a \\{b}`));
assert.ok(!valid(String.raw`a \\{b`));
console.log('ok');
