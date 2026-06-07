/**
 * build-cheatsheet.mjs
 *
 * Generates cheatsheet.md from <!-- index: ... --> markers in glossary.md,
 * companies.md, and whoswho.md. Run via: npm run build-cheatsheet
 *
 * Output is a flat alphabetical table (linked term + terse definition). The
 * definition is the marker's explicit `| descriptor` when present, otherwise a
 * clean-truncated fallback derived from the source entry. The build is pure and
 * deterministic — no LLM at build time. Terse definitions are authored into the
 * markers separately (see README).
 *
 * Export: extractEntries(fileContents, fileName) → Entry[]
 */

import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import { toString } from 'mdast-util-to-string';

// ---------------------------------------------------------------------------
// Types (JSDoc)
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} Entry
 * @property {string} term
 * @property {string} descriptor
 * @property {string} raw - untruncated source text (compression-pass input)
 * @property {string} anchor
 * @property {string} file
 * @property {number} line
 */

// ---------------------------------------------------------------------------
// Error class
// ---------------------------------------------------------------------------

export class IndexMarkerError extends Error {
  constructor(message) {
    super(message);
    this.name = 'IndexMarkerError';
  }
}

// ---------------------------------------------------------------------------
// Slug
// ---------------------------------------------------------------------------

export function slug(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // strip punctuation, keep word chars, whitespace, hyphen
    .trim()
    .replace(/\s/g, '-'); // each whitespace char → one hyphen (no collapse; matches GitHub)
}

// ---------------------------------------------------------------------------
// Truncation
// ---------------------------------------------------------------------------

const TRUNCATE_CAP = 120;

/**
 * Fallback definition shortener (used only when a marker has no explicit
 * `| descriptor`). Prefer the first sentence; if it still exceeds the cap, cut
 * at the last whole word before the cap and append an ellipsis — never mid-word.
 */
export function truncate(text) {
  const dotIdx = text.indexOf('. ');
  const firstSentence = dotIdx !== -1 ? text.slice(0, dotIdx + 1) : text;
  if (firstSentence.length <= TRUNCATE_CAP) {
    return firstSentence;
  }
  const clipped = firstSentence.slice(0, TRUNCATE_CAP);
  const lastSpace = clipped.lastIndexOf(' ');
  const wordSafe = lastSpace > 0 ? clipped.slice(0, lastSpace) : clipped;
  return wordSafe.replace(/[.,;:]$/, '') + '…';
}

// ---------------------------------------------------------------------------
// Marker regex
// ---------------------------------------------------------------------------

// Block-anchored: matches only when the HTML comment is the entire trimmed line.
// apply-definitions.mjs uses an unanchored form to match inline markers.
const MARKER_RE = /^<!--\s*index:\s*(.+?)\s*-->$/;

function parseMarkerPayload(raw, fileName, line) {
  const pipeIdx = raw.indexOf('|');
  let term, descriptor;
  if (pipeIdx !== -1) {
    term = raw.slice(0, pipeIdx).trim();
    descriptor = raw.slice(pipeIdx + 1).trim();
  } else {
    term = raw.trim();
    descriptor = null;
  }
  if (!term) {
    throw new IndexMarkerError(`Empty term in index marker at ${fileName}:${line}`);
  }
  return { term, descriptor };
}

// ---------------------------------------------------------------------------
// AST helpers
// ---------------------------------------------------------------------------

/**
 * Returns true if a paragraph's first child is a `strong` node containing
 * either a link or plain text — the "bold-prefix" paragraph pattern.
 * Companies/whoswho use strong+link; glossary framework sections use strong+text.
 */
function isBoldPrefixParagraph(node) {
  if (node.type !== 'paragraph') return false;
  const first = node.children && node.children[0];
  if (!first || first.type !== 'strong') return false;
  const inner = first.children && first.children[0];
  return inner && (inner.type === 'link' || inner.type === 'text');
}

/**
 * Returns true if `node` is a block-level html marker whose immediately
 * preceding block sibling is a heading at depth 3 or 4.
 */
function isHeadingEntryBlock(node, siblings, idx) {
  if (node.type !== 'html') return false;
  for (let i = idx - 1; i >= 0; i--) {
    const prev = siblings[i];
    if (prev.type === 'heading' && (prev.depth === 3 || prev.depth === 4)) return true;
    break; // stop at first non-skipped sibling
  }
  return false;
}

function getNextBlockSibling(siblings, idx) {
  return siblings[idx + 1] ?? null;
}

// ---------------------------------------------------------------------------
// Main extraction
// ---------------------------------------------------------------------------

/**
 * @param {string} fileContents
 * @param {string} fileName
 * @returns {Entry[]}
 */
export function extractEntries(fileContents, fileName) {
  const ast = unified().use(remarkParse).parse(fileContents);
  const entries = [];

  // H1 is ignored for anchor purposes; track most recent H2 or H3+ heading
  let currentHeading = null;

  function walk(node, siblings, idx, parentNode) {
    // Track H2 and H3 (and H4) headings for anchor resolution
    if (node.type === 'heading' && node.depth >= 2) {
      currentHeading = {
        depth: node.depth,
        text: toString(node, { includeHtml: false }),
        node,
      };
    }

    if (node.type === 'html') {
      const value = node.value.trim();
      const m = MARKER_RE.exec(value);
      if (m) {
        const line = node.position.start.line;
        const { term, descriptor: explicitDescriptor } = parseMarkerPayload(m[1], fileName, line);

        if (!currentHeading) {
          throw new IndexMarkerError(
            `Index marker "${term}" appears before any H2/H3 heading in ${fileName}:${line}`
          );
        }

        const anchor = slug(currentHeading.text);
        let descriptor;
        let raw;

        if (explicitDescriptor !== null) {
          // Case 1: explicit descriptor in marker payload
          descriptor = explicitDescriptor;
          raw = explicitDescriptor;
        } else if (parentNode && parentNode.type === 'paragraph' && isBoldPrefixParagraph(parentNode)) {
          // Case 3: inline html inside a bold-prefix paragraph
          // Strip the leading bold text from the paragraph's plain text.
          // Use includeHtml: false so the comment marker itself is excluded.
          const fullText = toString(parentNode, { includeHtml: false }).trim();
          const boldText = toString(parentNode.children[0], { includeHtml: false }).trim();
          let rest = fullText;
          if (rest.startsWith(boldText)) {
            rest = rest.slice(boldText.length).trim();
          }
          raw = rest;
          descriptor = truncate(rest);
        } else if (parentNode && parentNode.type !== 'paragraph') {
          // Case 2: block-level html whose previous block sibling is an H3/H4
          if (siblings && isHeadingEntryBlock(node, siblings, idx)) {
            const nextSib = getNextBlockSibling(siblings, idx);
            if (nextSib) {
              raw = toString(nextSib, { includeHtml: false }).trim();
              descriptor = truncate(raw);
            } else {
              throw new IndexMarkerError(
                `Block-level marker "${term}" has no following paragraph at ${fileName}:${line}`
              );
            }
          } else {
            throw new IndexMarkerError(
              `Inline sub-concept needs explicit descriptor at ${fileName}:${line}`
            );
          }
        } else {
          throw new IndexMarkerError(
            `Inline sub-concept needs explicit descriptor at ${fileName}:${line}`
          );
        }

        entries.push({ term, descriptor, raw, anchor, file: fileName, line });
      }
    }

    if (node.children) {
      for (let i = 0; i < node.children.length; i++) {
        walk(node.children[i], node.children, i, node);
      }
    }
  }

  walk(ast, [], 0, null);
  return entries;
}

// ---------------------------------------------------------------------------
// Sort
// ---------------------------------------------------------------------------

export function sortEntries(entries) {
  return [...entries].sort((a, b) =>
    a.term.localeCompare(b.term, 'en', { sensitivity: 'base' })
  );
}

// ---------------------------------------------------------------------------
// Duplicate detection
// ---------------------------------------------------------------------------

function deduplicateTerms(entries) {
  const byTermLower = new Map();

  for (const entry of entries) {
    const key = entry.term.toLowerCase();
    if (!byTermLower.has(key)) byTermLower.set(key, []);
    byTermLower.get(key).push(entry);
  }

  for (const [, group] of byTermLower) {
    if (group.length > 1) {
      const locations = group.map((e) => `${e.file}:${e.line}`).join(', ');
      process.stderr.write(
        `Warning: duplicate term "${group[0].term}" found at: ${locations}\n`
      );
      // Rename second-and-later entries to disambiguate
      for (let i = 1; i < group.length; i++) {
        group[i].term = `${group[i].term} (${group[i].file})`;
      }
    }
  }

}

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------

/** Escape characters that would break a Markdown table cell. */
function escapeCell(text) {
  return text.replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();
}

export function renderCheatsheet(entries) {
  const lines = [];

  lines.push('# Cheatsheet');
  lines.push('');
  lines.push(
    'Terse, alphabetical quick-reference of every indexed term across `glossary.md`, `companies.md`, and `whoswho.md`. Each term links to its full definition. Auto-generated by `scripts/build-cheatsheet.mjs` — do not edit by hand. Run `npm run build-cheatsheet` to regenerate.'
  );
  lines.push('');
  lines.push('| Term | Definition |');
  lines.push('|------|------------|');

  for (const entry of entries) {
    const term = `[${escapeCell(entry.term)}](${entry.file}#${entry.anchor})`;
    lines.push(`| ${term} | ${escapeCell(entry.descriptor)} |`);
  }

  lines.push('');
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Main entry point
// ---------------------------------------------------------------------------

const SOURCE_FILES = ['glossary.md', 'companies.md', 'whoswho.md'];

async function main() {
  const dump = process.argv.includes('--dump');
  const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const allEntries = [];

  for (const file of SOURCE_FILES) {
    const filePath = path.join(repoRoot, file);
    const contents = readFileSync(filePath, 'utf8');
    const entries = extractEntries(contents, file);
    allEntries.push(...entries);
  }

  if (dump) {
    // Emit untruncated source text per marker for the offline compression pass.
    // Keyed by file+term and taken pre-dedup, so terms match the literal marker
    // payloads that apply-definitions.mjs will rewrite.
    process.stdout.write(
      JSON.stringify(allEntries.map((e) => ({ file: e.file, term: e.term, raw: e.raw })))
    );
    return;
  }

  deduplicateTerms(allEntries);
  const sorted = sortEntries(allEntries);
  const output = renderCheatsheet(sorted);

  const outPath = path.join(repoRoot, 'cheatsheet.md');
  const tmpPath = outPath + '.tmp';
  writeFileSync(tmpPath, output, 'utf8');
  renameSync(tmpPath, outPath);

  process.stdout.write(`cheatsheet.md written: ${allEntries.length} entries\n`);
}

// Run main only when executed directly
const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  main().catch((err) => {
    if (err instanceof IndexMarkerError) {
      process.stderr.write(`Error: ${err.message}\n`);
    } else {
      process.stderr.write(`Unexpected error: ${err.stack || err.message}\n`);
    }
    process.exit(1);
  });
}
