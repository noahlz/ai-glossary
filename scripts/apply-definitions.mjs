/**
 * apply-definitions.mjs
 *
 * Maintenance helper: injects terse `| descriptor` text into bare
 * `<!-- index: Term -->` markers across the source docs. Reads a JSON array
 * `[{file, term, def}]` and rewrites each named source file in place.
 *
 * Idempotent: markers that already contain `|` are skipped. Exits non-zero if
 * any provided term has no matching bare marker (and is not already piped),
 * so a stale or mistyped term cannot silently no-op.
 *
 * Usage: node scripts/apply-definitions.mjs <defs.json>
 *
 * Export: applyToContent(content, defs) → { content, rewritten, skipped, unmatched }
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

/** Escape a string for literal use inside a RegExp. */
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Inject `| def` into every bare `<!-- index: term -->` marker in `content`.
 * Mirrors build-cheatsheet.mjs's MARKER_RE shape, but matches anywhere (markers
 * may be inline) and only the pipe-less form so the rewrite is idempotent.
 * Markers must be on a single line — the regex has no dotAll flag.
 *
 * @param {string} content
 * @param {{term: string, def: string}[]} defs
 * @returns {{content: string, rewritten: number, skipped: number, unmatched: string[]}}
 *   rewritten counts marker occurrences replaced, not unique input terms.
 */
export function applyToContent(content, defs) {
  let rewritten = 0;
  let skipped = 0;
  const unmatched = [];

  for (const { term, def } of defs) {
    const t = escapeRe(term);
    // Bare marker: term followed directly by the comment close, no pipe.
    const bareRe = new RegExp(`<!--\\s*index:\\s*${t}\\s*-->`, 'g');
    const matches = content.match(bareRe);
    if (matches) {
      content = content.replace(bareRe, `<!-- index: ${term} | ${def} -->`);
      rewritten += matches.length;
      continue;
    }
    // No bare marker — already piped (skip) or genuinely missing (error).
    const pipedRe = new RegExp(`<!--\\s*index:\\s*${t}\\s*\\|.*?-->`);
    if (pipedRe.test(content)) {
      skipped += 1;
    } else {
      unmatched.push(term);
    }
  }

  return { content, rewritten, skipped, unmatched };
}

function main() {
  const jsonPath = process.argv[2];
  if (!jsonPath) {
    process.stderr.write('Usage: node scripts/apply-definitions.mjs <defs.json>\n');
    process.exit(2);
  }

  const defs = JSON.parse(readFileSync(jsonPath, 'utf8'));
  const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

  // Group defs by source file so each file is read/written once.
  const byFile = new Map();
  for (const d of defs) {
    if (!byFile.has(d.file)) byFile.set(d.file, []);
    byFile.get(d.file).push({ term: d.term, def: d.def });
  }

  let totalRewritten = 0;
  let totalSkipped = 0;
  const allUnmatched = [];

  for (const [file, fileDefs] of byFile) {
    const filePath = path.join(repoRoot, file);
    const original = readFileSync(filePath, 'utf8');
    const { content, rewritten, skipped, unmatched } = applyToContent(original, fileDefs);
    if (content !== original) writeFileSync(filePath, content, 'utf8');
    totalRewritten += rewritten;
    totalSkipped += skipped;
    for (const u of unmatched) allUnmatched.push(`${file}: ${u}`);
    process.stdout.write(
      `${file}: ${rewritten} rewritten, ${skipped} skipped, ${unmatched.length} unmatched\n`
    );
  }

  process.stdout.write(
    `Total: ${totalRewritten} rewritten, ${totalSkipped} skipped, ${allUnmatched.length} unmatched\n`
  );

  if (allUnmatched.length > 0) {
    process.stderr.write('Unmatched terms (no bare marker found):\n');
    for (const u of allUnmatched) process.stderr.write(`  ${u}\n`);
    process.exit(1);
  }
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) main();
