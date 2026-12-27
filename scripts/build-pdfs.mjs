/**
 * build-pdfs.mjs
 *
 * Renders each content doc to dist/<name>.pdf, plus a one-page cover sheet,
 * dist/README.pdf, taken from README.md. Run via: npm run build-pdfs
 *
 * Pipeline: pandoc (GFM → HTML) → rewriteDocLinks, markEntries → weasyprint (HTML → PDF).
 * Both tools must be on PATH; `npm run setup-pdfs` installs them.
 *
 * Each PDF is stamped with the HEAD commit's date and SHA plus the repo URL.
 * The commit date is used instead of the build date so that rebuilding a commit
 * gives the same output. Uncommitted changes add a "-dirty" suffix.
 *
 * Exports: rewriteDocLinks(html) → html, markEntries(html) → html,
 * formatVersion(commit) → {label, url}, coverMarkdown(readme) → markdown
 */

import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const REPO_URL = 'https://github.com/noahlz/ai-glossary';

const COVER_SECTIONS = ['Documents', 'Attribution', 'License'];

const DOCS = [
  { name: 'README', prepare: coverMarkdown },
  { name: 'glossary', toc: true },
  { name: 'companies' },
  { name: 'whoswho' },
  { name: 'cheatsheet' },
];

/**
 * Point relative links to repo Markdown files (`./glossary.md#anchor`) at
 * GitHub. PDF viewers handle relative links between files inconsistently, and
 * weasyprint would otherwise bake local file paths into the output.
 */
export function rewriteDocLinks(html) {
  return html.replace(
    /href="(?:\.\/)?([\w-]+\.md)(#[^"]*)?"/g,
    (_, file, anchor = '') => `href="${REPO_URL}/blob/main/${file}${anchor}"`
  );
}

/**
 * Tag bold-term entries (`**Term** definition…`) so the stylesheet can put the
 * term on its own line. Skips callouts and bold-only labels such as "Sources:".
 */
export function markEntries(html) {
  return html.replace(
    /<p>(?=<strong>(?!Mix-up|Discussion)(?:(?!<\/strong>).)*<\/strong>\s+\S)/gs,
    '<p class="entry">'
  );
}

/**
 * Reduce README.md to the cover sheet: title, intro, and COVER_SECTIONS.
 * Documents are listed by PDF file name, without links, because PDF viewers
 * handle links between files inconsistently. Images are dropped so that the
 * build does not fetch the license badge.
 */
export function coverMarkdown(readme) {
  const [intro, ...sections] = readme.split(/^(?=## )/m);
  const kept = COVER_SECTIONS.map((title) => {
    const section = sections.find((s) => s.split('\n', 1)[0].trim() === `## ${title}`);
    if (!section) throw new Error(`README.md has no "## ${title}" section`);
    return section;
  });
  return [intro, ...kept]
    .join('')
    .replace(/^\[?!\[.*\n/gm, '')
    .replace(/\[`([\w-]+)\.md`\]\([^)]*\)/g, '**$1.pdf**');
}

/**
 * @param {{sha: string, date: string, dirty: boolean}} commit
 * @returns {{label: string, url: string}} label is e.g. "2026-12-27 (7cf6de2f14)"
 */
export function formatVersion({ sha, date, dirty }) {
  return {
    label: `${date} (${sha.slice(0, 10)}${dirty ? '-dirty' : ''})`,
    url: `${REPO_URL}/tree/${sha}`,
  };
}

function readCommit(repoRoot) {
  const git = (...args) => run('git', ['-C', repoRoot, ...args]).trim();
  const [sha, date, epoch] = git('show', '-s', '--format=%H %cs %ct', 'HEAD').split(' ');
  return { sha, date, epoch, dirty: git('status', '--porcelain') !== '' };
}

function run(command, args, input) {
  const result = spawnSync(command, args, {
    input,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.error?.code === 'ENOENT') {
    throw new Error(`${command} not found on PATH (run: npm run setup-pdfs)`);
  }
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} exited with ${result.status}:\n${result.stderr}`);
  }
  if (result.stderr) process.stderr.write(result.stderr);
  return result.stdout;
}

function main() {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const repoRoot = path.resolve(scriptDir, '..');
  const pdfDir = path.join(scriptDir, 'pdf');
  const outDir = path.join(repoRoot, 'dist');
  mkdirSync(outDir, { recursive: true });

  const commit = readCommit(repoRoot);
  const version = formatVersion(commit);
  // Fixes the timestamps weasyprint embeds in subsetted fonts.
  process.env.SOURCE_DATE_EPOCH = commit.epoch;

  for (const { name, toc, prepare = (markdown) => markdown } of DOCS) {
    const markdown = readFileSync(path.join(repoRoot, `${name}.md`), 'utf8');
    const html = run('pandoc', [
      '--from=gfm',
      '--to=html5',
      '--standalone',
      `--template=${path.join(pdfDir, 'template.html')}`,
      // Promotes the H1 to the document title, so the TOC can follow it.
      '--shift-heading-level-by=-1',
      `--variable=doc:${name}`,
      `--variable=version:${version.label}`,
      `--variable=version-url:${version.url}`,
      `--variable=repo-url:${REPO_URL}`,
      ...(toc ? ['--toc', '--toc-depth=2'] : []),
    ], prepare(markdown));
    const outPath = path.join(outDir, `${name}.pdf`);
    run(
      'weasyprint',
      ['--quiet', '--stylesheet', path.join(pdfDir, 'style.css'), '-', outPath],
      markEntries(rewriteDocLinks(html))
    );
    process.stdout.write(`${path.relative(repoRoot, outPath)} written: ${version.label}\n`);
  }
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  try {
    main();
  } catch (err) {
    process.stderr.write(`Error: ${err.message}\n`);
    process.exit(1);
  }
}
