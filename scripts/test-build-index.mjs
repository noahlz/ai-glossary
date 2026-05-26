/**
 * test-build-index.mjs
 *
 * Fixture-driven tests for build-index.mjs using Node's built-in test runner.
 * Run with: node --test scripts/test-build-index.mjs
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { slug, extractEntries } from './build-index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixturePath = path.join(__dirname, '__fixtures__', 'sample-h3.md');
const fixtureContents = readFileSync(fixturePath, 'utf8');
const fixtureName = 'sample-h3.md';

// ---------------------------------------------------------------------------
// slug() tests
// ---------------------------------------------------------------------------

test('slug: Foundation Model', () => {
  assert.equal(slug('Foundation Model'), 'foundation-model');
});

test('slug: Large Language Model (LLM)', () => {
  assert.equal(slug('Large Language Model (LLM)'), 'large-language-model-llm');
});

test('slug: Alibaba (Qwen)', () => {
  assert.equal(slug('Alibaba (Qwen)'), 'alibaba-qwen');
});

test('slug: Meta AI / FAIR — slash stripped, surrounding spaces become double hyphen', () => {
  // / is stripped (not \w, \s, or -); "Meta AI  FAIR" → each \s → "-" → "meta-ai--fair"
  // Matches GitHub's actual anchor behavior.
  assert.equal(slug('Meta AI / FAIR'), 'meta-ai--fair');
});

test('slug: Founders & Lab Leadership — ampersand stripped, double hyphen preserved', () => {
  // & is stripped; "Founders  Lab Leadership" → "founders--lab-leadership"
  // Matches GitHub's actual anchor behavior.
  assert.equal(slug('Founders & Lab Leadership'), 'founders--lab-leadership');
});

// ---------------------------------------------------------------------------
// extractEntries() fixture tests
// ---------------------------------------------------------------------------

test('fixture: extracts 3 entries', () => {
  const entries = extractEntries(fixtureContents, fixtureName);
  assert.equal(entries.length, 3);
});

test('fixture entry 1: Sample Entry (H3 block style)', () => {
  const entries = extractEntries(fixtureContents, fixtureName);
  const e = entries[0];
  assert.equal(e.term, 'Sample Entry');
  assert.ok(
    e.descriptor.startsWith('This is the descriptor for sample entry.'),
    `Expected descriptor to start with "This is the descriptor for sample entry." but got: "${e.descriptor}"`
  );
  assert.equal(e.anchor, 'sample-entry');
  assert.equal(e.file, fixtureName);
});

test('fixture entry 2: ExampleCorp (bold-link paragraph style)', () => {
  const entries = extractEntries(fixtureContents, fixtureName);
  const e = entries[1];
  assert.equal(e.term, 'ExampleCorp');
  assert.ok(
    e.descriptor.startsWith('This is the rest-of-paragraph descriptor for ExampleCorp'),
    `Expected descriptor to start with "This is the rest-of-paragraph descriptor for ExampleCorp" but got: "${e.descriptor}"`
  );
  assert.equal(e.anchor, 'bold-inline-cluster');
});

test('fixture entry 3: Frobnicate (explicit descriptor)', () => {
  const entries = extractEntries(fixtureContents, fixtureName);
  const e = entries[2];
  assert.equal(e.term, 'Frobnicate');
  assert.equal(e.descriptor, 'A made-up term for testing.');
  assert.equal(e.anchor, 'inline-sub-concept-test');
});
