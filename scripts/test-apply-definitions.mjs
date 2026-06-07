/**
 * test-apply-definitions.mjs
 *
 * Tests for apply-definitions.mjs — the maintenance helper that injects terse
 * `| descriptor` text into bare `<!-- index: Term -->` markers.
 * Run with: node --test scripts/test-apply-definitions.mjs
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { applyToContent } from './apply-definitions.mjs';

test('applyToContent: injects descriptor into a bare marker', () => {
  const src = '### Foo\n<!-- index: Foo -->\n\nBody.\n';
  const r = applyToContent(src, [{ term: 'Foo', def: 'A terse jog.' }]);
  assert.ok(
    r.content.includes('<!-- index: Foo | A terse jog. -->'),
    `got: ${r.content}`
  );
  assert.equal(r.rewritten, 1);
  assert.equal(r.skipped, 0);
  assert.deepEqual(r.unmatched, []);
});

test('applyToContent: idempotent — re-applying skips an already-piped marker', () => {
  const src = '<!-- index: Foo | A terse jog. -->\n';
  const r = applyToContent(src, [{ term: 'Foo', def: 'Different.' }]);
  assert.equal(r.rewritten, 0);
  assert.equal(r.skipped, 1);
  assert.equal(r.content, src, 'content is unchanged');
});

test('applyToContent: reports unmatched terms', () => {
  const src = '<!-- index: Foo -->\n';
  const r = applyToContent(src, [{ term: 'Bar', def: 'x' }]);
  assert.deepEqual(r.unmatched, ['Bar']);
  assert.equal(r.rewritten, 0);
});

test('applyToContent: matches an inline marker and preserves surrounding text', () => {
  const src = 'Uses BPE <!-- index: Byte Pair Encoding --> here.';
  const r = applyToContent(src, [
    { term: 'Byte Pair Encoding', def: 'Subword tokenizer.' },
  ]);
  assert.ok(
    r.content.includes(
      'Uses BPE <!-- index: Byte Pair Encoding | Subword tokenizer. --> here.'
    ),
    `got: ${r.content}`
  );
  assert.equal(r.rewritten, 1);
});

test('applyToContent: term with regex-special chars is matched literally', () => {
  const src = '<!-- index: GPT-4 (model) -->';
  const r = applyToContent(src, [{ term: 'GPT-4 (model)', def: 'OpenAI model.' }]);
  assert.ok(
    r.content.includes('<!-- index: GPT-4 (model) | OpenAI model. -->'),
    `got: ${r.content}`
  );
  assert.equal(r.rewritten, 1);
});

test('applyToContent: unclosed comment fragment is not treated as piped', () => {
  // A malformed fragment without --> close should NOT trigger the skip path.
  const src = 'Text with <!-- index: Foo | unclosed fragment here\nNew line.';
  const r = applyToContent(src, [{ term: 'Foo', def: 'def' }]);
  // No bare marker and no properly-closed piped marker: term should be unmatched
  assert.deepEqual(r.unmatched, ['Foo'], 'unclosed fragment is not treated as piped');
  assert.equal(r.skipped, 0);
  assert.equal(r.rewritten, 0);
});

test('applyToContent: def containing pipe produces valid marker and is idempotent', () => {
  const src = '<!-- index: Term -->\n';
  const r = applyToContent(src, [{ term: 'Term', def: 'See A | B' }]);
  assert.ok(
    r.content.includes('<!-- index: Term | See A | B -->'),
    `got: ${r.content}`
  );
  assert.equal(r.rewritten, 1);

  // Second pass: already piped, must be skipped
  const r2 = applyToContent(r.content, [{ term: 'Term', def: 'See A | B' }]);
  assert.equal(r2.skipped, 1, 'piped marker with | in def is recognized as already-piped');
  assert.equal(r2.rewritten, 0);
  assert.deepEqual(r2.unmatched, []);
});

test('applyToContent: duplicate terms in defs — first wins, second is skipped', () => {
  const src = '<!-- index: Foo -->\n';
  const r = applyToContent(src, [
    { term: 'Foo', def: 'First' },
    { term: 'Foo', def: 'Second' },
  ]);
  assert.equal(r.rewritten, 1);
  assert.equal(r.skipped, 1);
  assert.ok(r.content.includes('<!-- index: Foo | First -->'), 'first definition wins');
});
