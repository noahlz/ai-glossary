/**
 * test-build-pdfs.mjs
 *
 * Tests for link rewriting, entry marking, and version stamps in build-pdfs.mjs. Rendering itself needs
 * pandoc and weasyprint, so it is not covered here.
 * Run with: node --test scripts/test-build-pdfs.mjs
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { formatVersion, markEntries, rewriteDocLinks } from './build-pdfs.mjs';

const BLOB = 'https://github.com/noahlz/ai-glossary/blob/main';

test('rewriteDocLinks: relative doc link keeps its anchor', () => {
  assert.equal(
    rewriteDocLinks('<a href="whoswho.md#founders--lab-leadership">x</a>'),
    `<a href="${BLOB}/whoswho.md#founders--lab-leadership">x</a>`
  );
});

test('rewriteDocLinks: leading ./ is dropped', () => {
  assert.equal(
    rewriteDocLinks('<a href="./glossary.md">x</a>'),
    `<a href="${BLOB}/glossary.md">x</a>`
  );
});

test('rewriteDocLinks: external and in-document links are unchanged', () => {
  const html = '<a href="https://example.com/a.md">x</a><a href="#rag">y</a>';
  assert.equal(rewriteDocLinks(html), html);
});

test('markEntries: tags a paragraph that opens with a bold term', () => {
  assert.equal(
    markEntries('<p><strong><a href="#">Acme</a></strong> A lab.</p>'),
    '<p class="entry"><strong><a href="#">Acme</a></strong> A lab.</p>'
  );
});

test('markEntries: leaves callouts and bold-only labels alone', () => {
  const html =
    '<p><strong>Mix-up: A vs. B</strong> Text.</p>\n' +
    '<p><strong>Discussion: C</strong> Text.</p>\n' +
    '<p><strong>Sources:</strong></p>\n<ul></ul>';
  assert.equal(markEntries(html), html);
});

const COMMIT = {
  sha: '7cf6de2f14aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  date: '2026-12-27',
  dirty: false,
};

test('formatVersion: label has commit date and short SHA', () => {
  assert.equal(formatVersion(COMMIT).label, '2026-12-27 (7cf6de2f14)');
});

test('formatVersion: url points at the full commit SHA', () => {
  assert.equal(
    formatVersion(COMMIT).url,
    `https://github.com/noahlz/ai-glossary/tree/${COMMIT.sha}`
  );
});

test('formatVersion: uncommitted changes are flagged in the label', () => {
  assert.equal(
    formatVersion({ ...COMMIT, dirty: true }).label,
    '2026-12-27 (7cf6de2f14-dirty)'
  );
});
