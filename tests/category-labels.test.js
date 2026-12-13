import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCategory, categoryOptions } from '../src/landing/categoryLabels.js';

test('normalizes known categories and hides placeholder/test labels', () => {
  assert.equal(normalizeCategory('tree seed'), 'Seeds');
  assert.equal(normalizeCategory(' category '), 'Other');
  assert.equal(normalizeCategory('w3eft'), 'Other');
  assert.equal(normalizeCategory('plant care'), 'Plant Care');
});

test('category options are deduplicated and stable', () => {
  assert.deepEqual(categoryOptions(['plants', 'Plants', 'category', 'tree seed']), ['All', 'Plants', 'Seeds', 'Other']);
});
