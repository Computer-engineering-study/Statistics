import test from 'node:test';
import assert from 'node:assert/strict';
import { makeRng, drawPopulationValue, summarize, sampleIndices } from '../shared/core.js';

test('seeded random streams reproduce exactly', () => {
  const a = makeRng(7281), b = makeRng(7281);
  assert.deepEqual(Array.from({ length: 20 }, a), Array.from({ length: 20 }, b));
});

test('population generators produce their intended centers', () => {
  for (const [kind, expected, tolerance] of [['exponential', 10, .35], ['uniform', 10, .2], ['normal', 10, .2], ['bimodal', 10, .3]]) {
    const rng = makeRng(201);
    const values = Array.from({ length: 12000 }, () => drawPopulationValue(kind, rng));
    assert.ok(Math.abs(summarize(values).mean - expected) < tolerance, `${kind} mean drifted`);
  }
});

test('sampling without replacement returns unique in-range indices', () => {
  const xs = sampleIndices(500, 160, makeRng(99), false);
  assert.equal(xs.length, 160);
  assert.equal(new Set(xs).size, 160);
  assert.ok(xs.every((x) => x >= 0 && x < 500));
});

test('sampling with replacement can repeat an index', () => {
  const xs = sampleIndices(5, 100, makeRng(11), true);
  assert.equal(xs.length, 100);
  assert.ok(new Set(xs).size < xs.length);
});

test('online summary returns population SD and mean', () => {
  const result = summarize([1, 2, 3, 4]);
  assert.ok(Math.abs(result.mean - 2.5) < 1e-12);
  assert.ok(Math.abs(result.sd - Math.sqrt(1.25)) < 1e-12);
});
