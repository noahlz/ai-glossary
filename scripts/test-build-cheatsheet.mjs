/**
 * test-build-cheatsheet.mjs
 *
 * Fixture-driven tests for build-cheatsheet.mjs using Node's built-in test runner.
 * Run with: node --test scripts/test-build-cheatsheet.mjs
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { slug, extractEntries, sortEntries, renderCheatsheet, truncate } from './build-cheatsheet.mjs';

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

// ---------------------------------------------------------------------------
// raw field (untruncated source) tests — input for the --dump compression pass
// ---------------------------------------------------------------------------

test('extractEntries: entry carries untruncated `raw` longer than its truncated descriptor', () => {
  const entries = extractEntries(fixtureContents, fixtureName);
  const e = entries[0]; // Sample Entry — long multi-sentence body
  assert.ok(e.raw, 'entry has a raw field');
  assert.ok(
    e.raw.length > e.descriptor.length,
    `expected raw (${e.raw.length}) longer than descriptor (${e.descriptor.length})`
  );
  // raw retains later-sentence text that the truncated descriptor drops
  assert.ok(e.raw.includes('two sentences'), 'raw includes text beyond the first sentence');
  assert.ok(!e.descriptor.includes('two sentences'), 'descriptor is the truncated first sentence only');
});

test('extractEntries: explicit-descriptor entry has raw equal to the explicit text', () => {
  const entries = extractEntries(fixtureContents, fixtureName);
  const e = entries[2]; // Frobnicate — explicit descriptor, nothing to truncate
  assert.equal(e.raw, 'A made-up term for testing.');
});

// ---------------------------------------------------------------------------
// renderCheatsheet() tests
// ---------------------------------------------------------------------------

test('renderCheatsheet: emits a flat table with header, no letter sections', () => {
  const out = renderCheatsheet([
    { term: 'Beta', descriptor: 'Second letter.', anchor: 'beta', file: 'glossary.md' },
    { term: 'Alpha', descriptor: 'First letter.', anchor: 'alpha', file: 'glossary.md' },
  ]);
  assert.ok(out.startsWith('# Cheatsheet'), 'starts with H1');
  assert.ok(out.includes('| Term | Definition |'), 'has table header row');
  assert.ok(out.includes('|------|------------|'), 'has table separator row');
  assert.ok(!/^## /m.test(out), 'has no letter-group H2 sections');
  assert.ok(
    out.includes('| [Beta](glossary.md#beta) | Second letter. |'),
    'renders a linked term row'
  );
});

test('renderCheatsheet: escapes pipes and newlines in cells', () => {
  const out = renderCheatsheet([
    { term: 'A|B', descriptor: 'one | two\nthree', anchor: 'ab', file: 'glossary.md' },
  ]);
  assert.ok(out.includes('| [A\\|B](glossary.md#ab) | one \\| two three |'), `got: ${out}`);
});

test('sortEntries: alphabetical, case-insensitive', () => {
  const sorted = sortEntries([
    { term: 'banana' },
    { term: 'Apple' },
    { term: 'cherry' },
  ]);
  assert.deepEqual(sorted.map((e) => e.term), ['Apple', 'banana', 'cherry']);
});

// ---------------------------------------------------------------------------
// truncate() unit tests
// ---------------------------------------------------------------------------

test('truncate: returns first sentence when short enough', () => {
  const text = 'This is a short sentence. And here is another sentence.';
  assert.equal(truncate(text), 'This is a short sentence.');
});

test('truncate: clips first sentence at word boundary when > 120 chars', () => {
  // Build a first sentence that is > 120 chars so truncate must clip it.
  const longFirst = 'A '.repeat(65).trimEnd() + '.'; // 131 chars, ends with "A."
  const text = longFirst + ' Second sentence.';
  const result = truncate(text);
  assert.ok(result.length <= 120, `expected result length <= 120 but got ${result.length}`);
  assert.ok(result.endsWith('…'), `expected result to end with ellipsis but got: "${result}"`);
  assert.ok(!result.includes('.…'), 'trailing period should be stripped before ellipsis');
});

test('truncate: returns full text when no period and length <= 120', () => {
  const text = 'No period here and the total text is short enough to return as-is';
  assert.ok(text.length <= 120, 'precondition: text is within cap');
  assert.equal(truncate(text), text);
});

test('truncate: clips at word boundary when no period and > 120', () => {
  // 130-char string with no period.
  const text = 'word '.repeat(26).trimEnd(); // "word word ... word" (130 chars)
  assert.ok(text.length > 120, `precondition: text length is ${text.length}`);
  assert.ok(!text.includes('.'), 'precondition: no period in text');
  const result = truncate(text);
  assert.ok(result.length <= 120, `expected result length <= 120 but got ${result.length}`);
  assert.ok(result.endsWith('…'), `expected result to end with ellipsis but got: "${result}"`);
  assert.ok(!/ $/.test(result.replace('…', '')), 'no trailing space before ellipsis');
});

// ---------------------------------------------------------------------------
// raw field: bold-prefix paragraph (Case 3)
// ---------------------------------------------------------------------------

test('extractEntries: bold-prefix entry has raw equal to paragraph text with bold stripped', () => {
  const entries = extractEntries(fixtureContents, fixtureName);
  const e = entries[1]; // ExampleCorp
  assert.equal(
    e.raw,
    'This is the rest-of-paragraph descriptor for ExampleCorp, a fictional company'
  );
});
