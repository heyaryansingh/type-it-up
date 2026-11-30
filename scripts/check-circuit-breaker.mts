/**
 * Self-check: a failed half-open probe reopens the circuit.
 * Run with: node --experimental-transform-types scripts/check-circuit-breaker.mts
 */
import assert from 'node:assert';
import { CircuitBreaker, CircuitState } from '../lib/retry-handler.ts';

const real = Date.now;
let t = 1_000_000;
Date.now = () => t;
const cb = new CircuitBreaker({ failureThreshold: 2, resetTimeout: 1000, minimumRequests: 2 });
const fail = () => Promise.reject(new Error('x'));
await cb.execute(fail).catch(() => {});
await cb.execute(fail).catch(() => {});
assert.equal(cb.getState(), CircuitState.OPEN);
t += 1000;
await cb.execute(fail).catch(() => {});
assert.equal(cb.getState(), CircuitState.OPEN);
await assert.rejects(cb.execute(async () => 1), /OPEN/);
Date.now = real;
console.log('ok');
