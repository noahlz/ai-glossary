# Multi-Doc Refactor — Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extract the AI Companies and Products section from `glossary.md` into a new `companies.md`, add `<!-- index: ... -->` markers to every entry across the project, scaffold `whoswho.md`, and update `README.md` to list the new docs.

**Architecture:** Pure markdown refactor. No code, no tests, no build tools. Verification is grep-based: count markers, check file presence, confirm sections removed/added.

**Tech Stack:** Markdown. CLI tools (`grep`, `wc`, `awk`) for verification.

**Spec:** `docs/superpowers/specs/2026-05-20-multidoc-refactor-design.md`

---

## Spec Alignment Notes

The spec says "Add `<!-- index: Term -->` markers under every H3 in `glossary.md`." Implementing that literally would put markers on six cluster-organizer H3s in the Frameworks section (`### Orchestration Frameworks`, `### Cloud AI Platforms`, etc.) that are structural, not term entries. Inside those cluster H3s are 37 bold-inline entries (LangChain, Bedrock, etc.) — identical in shape to the companies bold-link entries we're indexing.

This plan resolves the ambiguity:
- **Skip** the 6 cluster-organizer H3s in Frameworks (they don't get markers).
- **Mark** the 37 bold-inline entries inside Frameworks (they're terms; same pattern as companies).
- **Mark** every other H3 in glossary.md (term entries; the spec's intent).

This is a Phase 1 scope expansion vs. the spec literal text. Net effect: Phase 1 covers all index-worthy entries in glossary.md, so when Phase 3's index tool runs it finds the full set.

## Baseline counts (verified 2026-05-21)

- `glossary.md`: 1274 lines, 119 H3 headers
- AI Companies and Products section: lines 1219–1270 (52 lines), to become `companies.md`
- Companies section bold-link entries: 37 (3 cluster H3s + 37 entries + 1 trailing mix-up callout)
- Frameworks section bold-inline entries: 37 (across 6 cluster H3s)
- Term-entry H3s remaining in `glossary.md` after extraction: 119 − 3 (companies cluster H3s) − 6 (Frameworks cluster H3s) = **110 H3s to mark in glossary.md**

Expected marker totals after Phase 1:
- `companies.md`: 37 markers (one per bold-link entry)
- `glossary.md`: 110 H3 markers + 37 Frameworks bold-inline markers = **147 markers**
- Grand total: **184 markers**

## Git policy

Per the user's global rule, **Claude does not run `git` commands**. Each commit step in this plan is for the user to run manually. Subagents executing this plan must NOT run any `git` commands either; they signal "ready to commit" and the user takes it from there.

---

## Task 1: Capture baseline for verification

**Files:**
- Read: `glossary.md`, `README.md`

- [ ] **Step 1: Record current state**

Run these commands and confirm the output:

```bash
wc -l glossary.md
# Expected: 1274 glossary.md

grep -c "^### " glossary.md
# Expected: 119

grep -c "<!-- index:" glossary.md
# Expected: 0

ls companies.md whoswho.md 2>/dev/null | wc -l
# Expected: 0  (neither file exists yet)
```

If any number differs, STOP and investigate before proceeding — the plan assumes this baseline.

- [ ] **Step 2: No commit (read-only verification)**

---

## Task 2: Create companies.md (file content only, glossary unchanged yet)

**Files:**
- Create: `companies.md`

- [ ] **Step 1: Read source content from glossary.md**

Read `glossary.md` lines 1219–1270. This is the source content to copy into `companies.md`. Do NOT modify `glossary.md` in this task — Task 3 handles the deletion.

The 52-line block contains: 1 H2 header, 1 preamble paragraph, 3 cluster H3 headers, 3 cluster-internal preamble paragraphs (Frontier Labs has none; Consumer and Enterprise each have one), 37 bold-link entry paragraphs, and 1 Gemini mix-up blockquote.

- [ ] **Step 2: Write `companies.md` by reproducing the source verbatim with exactly three header-level changes and one preamble rewrite**

Mechanical transformation rules:

1. Promote `## AI Companies and Products` (line 1219) → `# AI Companies and Products` (H1).
2. Promote `### Frontier Labs` (line 1223) → `## Frontier Labs` (H2).
3. Promote `### Consumer AI Products` (line 1234) → `## Consumer AI Products` (H2).
4. Promote `### Enterprise / Developer AI Products` (line 1250) → `## Enterprise / Developer AI Products` (H2).
5. Replace the preamble paragraph (line 1221) with the rewritten preamble below, which adds explicit `glossary.md` links for the cross-references the original prose alludes to.
6. Reproduce all 37 entry paragraphs and 2 cluster-internal preamble paragraphs (Consumer at original line 1236, Enterprise at original line 1252) and the Gemini mix-up callout (line 1270) **verbatim, byte-for-byte**.

Rewritten preamble (replaces original line 1221):

```markdown
The labs that build foundation models and the flagship products they ship. Entries are intentionally brief – for technical depth on the models, see the Core Concepts and Architecture Variants sections of [`glossary.md`](./glossary.md); for the platforms these companies operate, see the Frameworks, Platforms, and Runtimes section of [`glossary.md`](./glossary.md). NVIDIA (hardware, already covered in GPU, NIM, Triton, TensorRT-LLM, and NVLink entries) and Microsoft (covered through Azure OpenAI, Microsoft 365 Copilot, GitHub Copilot, and Microsoft Agent Framework entries) are intentionally not listed again here.
```

(The change vs. the original: each of the two cross-section references now wraps `glossary.md` in a markdown link to `./glossary.md`. No other words change.)

Concrete procedure:
1. Read `glossary.md` lines 1219–1270 into memory.
2. Apply the 4 header promotions and the 1 preamble swap.
3. Write the result to `companies.md`.
4. Do NOT introduce, remove, or reflow any other content.

- [ ] **Step 3: Verify `companies.md` was created correctly**

```bash
wc -l companies.md
# Expected: roughly 52-56 lines (similar to extracted section, ±a few for the preamble rewrite)

grep -c '^## ' companies.md
# Expected: 3  (Frontier Labs, Consumer AI Products, Enterprise / Developer AI Products)

grep -c '^# ' companies.md
# Expected: 1  (the H1 title)

grep -c '^\*\*\[' companies.md
# Expected: 37  (the bold-link entries)

grep -c '^> \*\*Mix-up' companies.md
# Expected: 1  (the Gemini mix-up callout)
```

If any count differs, fix the file before proceeding.

- [ ] **Step 4: Signal user to commit**

Suggested commit message (user runs `git add companies.md && git commit -m "..."`):

```
Create companies.md from glossary.md companies section

Extract the AI Companies and Products section into its own file.
glossary.md is not yet modified; the section will be removed in
the next commit.
```

---

## Task 3: Remove the companies section from glossary.md

**Files:**
- Modify: `glossary.md` (delete lines 1219–1271)

- [ ] **Step 1: Delete the companies section**

Using the Edit tool, find the start marker and replace through the end marker.

Find (uniquely identifies the start):

```
## AI Companies and Products
```

Replace the entire section from that H2 through the trailing Gemini mix-up callout (inclusive) and the trailing blank line, leaving the blank line that was at line 1218 to separate the Groq sources from `## A Note on Sources`.

Simplest mechanical implementation: use the Edit tool with `old_string` set to the entire 53-line block from `## AI Companies and Products` through the Gemini mix-up paragraph plus its trailing blank line, and `new_string` set to empty.

- [ ] **Step 2: Verify glossary.md shrank as expected**

```bash
wc -l glossary.md
# Expected: 1221  (1274 - 53 = 1221)

grep -c "^## AI Companies and Products" glossary.md
# Expected: 0

grep -c "^## A Note on Sources" glossary.md
# Expected: 1

grep -c "^### " glossary.md
# Expected: 116  (119 - 3 cluster H3s)
```

Also verify the Note on Sources still has a blank line above it:

```bash
awk 'NR>=1215 && NR<=1220 { printf "%d: [%s]\n", NR, $0 }' glossary.md
# Expected: blank line immediately above "## A Note on Sources"
```

- [ ] **Step 3: Signal user to commit**

Suggested commit message:

```
Remove AI Companies and Products section from glossary.md

Section now lives in companies.md (added in previous commit).
```

---

## Task 4: Add index markers to every entry in companies.md

**Files:**
- Modify: `companies.md`

- [ ] **Step 1: Append `<!-- index: NAME -->` to each of the 37 bold-link entries**

For every line in `companies.md` starting with `**[Name](url).**`, append ` <!-- index: Name -->` at the end of the paragraph (before the newline). The `Name` is the text inside `[...]`.

Examples (apply this pattern, do not transcribe these specific lines if they differ from the file):

```markdown
**[OpenAI](https://openai.com/about/).** ... infrastructure partnership. See the ChatGPT vs. GPT vs. OpenAI mix-up earlier in the doc for the product-vs-model framing. <!-- index: OpenAI -->
**[Anthropic](https://www.anthropic.com/company).** ... Backed by Amazon and Google with infrastructure across both clouds. <!-- index: Anthropic -->
**[Google DeepMind](https://deepmind.google/).** ... <!-- index: Google DeepMind -->
```

For multi-word names with disambiguating parentheticals (e.g., `**[Alibaba (Qwen)](url).**`), use the bracketed text verbatim as the index term: `<!-- index: Alibaba (Qwen) -->`.

Special cases:
- `**[Microsoft Copilot (consumer)](url).**` → `<!-- index: Microsoft Copilot (consumer) -->`
- `**[Meta AI / FAIR](url).**` → `<!-- index: Meta AI / FAIR -->`
- `**[Meta AI](url).**` (the consumer product, distinct from the Meta AI / FAIR org) → `<!-- index: Meta AI -->` — note this collides with the Meta AI part of "Meta AI / FAIR"; the index tool will warn in Phase 3, which is fine, and we'll disambiguate then.

**Implementation strategy:** Do NOT write 37 separate Edit calls. Read the entire `companies.md`, then write it back with all markers appended in a single Write call. The 37 entries are uniquely identifiable by the pattern `^\*\*\[` at line start.

- [ ] **Step 2: Verify marker count**

```bash
grep -c "<!-- index:" companies.md
# Expected: 37

grep -c '^\*\*\[' companies.md
# Expected: 37  (entry count unchanged)

# Sanity: every entry line should now contain " <!-- index: " (note the trailing space before the marker)
awk '/^\*\*\[/ { if (!match($0, / <!-- index: [^>]+ -->$/)) { print "UNMARKED:", NR, $0; exit 1 } }' companies.md
# Expected: no output (all entries marked, marker is last thing on each line)
```

- [ ] **Step 3: Signal user to commit**

Suggested commit message:

```
Add index markers to every entry in companies.md
```

---

## Task 5: Add index markers under every term-entry H3 in glossary.md

**Files:**
- Modify: `glossary.md`

- [ ] **Step 1: Identify which H3s to skip (cluster organizers)**

Six H3s in the Frameworks section are cluster organizers, not term entries. They MUST NOT get markers. After Task 3, their line positions in `glossary.md` are approximately:

- `### Orchestration Frameworks`
- `### Cloud AI Platforms`
- `### Model Gateways and Routers`
- `### Observability and Evaluation`
- `### Inference Serving and Runtime`
- `### Developer Platforms and Model Hosts`

Verify the set:

```bash
grep -nE "^### (Orchestration Frameworks|Cloud AI Platforms|Model Gateways and Routers|Observability and Evaluation|Inference Serving and Runtime|Developer Platforms and Model Hosts)$" glossary.md
# Expected: 6 matches
```

Every OTHER H3 (110 total) gets a marker.

- [ ] **Step 2: Insert `<!-- index: H3 Text -->` on the line immediately following each term-entry H3**

Pattern: for an H3 like `### Foundation Model`, the next non-blank line becomes:

```markdown
### Foundation Model
<!-- index: Foundation Model -->

A foundation model is a machine learning or deep learning model trained on large datasets...
```

For H3s with parenthetical disambiguation like `### Large Language Model (LLM)`, the marker uses the heading text verbatim: `<!-- index: Large Language Model (LLM) -->`.

**Implementation strategy:** Read the entire `glossary.md`, walk it line by line, and for each line matching `^### ` (and NOT being one of the 6 cluster organizers above), insert a marker line and a blank line after the heading. Maintain the existing blank line that was between the heading and the body paragraph.

Result for a typical entry:

```markdown
### Foundation Model
<!-- index: Foundation Model -->

A foundation model is a machine learning or deep learning model...
```

Result for a cluster organizer (NO marker inserted):

```markdown
### Orchestration Frameworks

**LangChain.** An open-source orchestration framework...
```

- [ ] **Step 3: Verify marker count and line growth**

```bash
grep -c "^### " glossary.md
# Expected: 116  (unchanged from after Task 3)

grep -c "^<!-- index:" glossary.md
# Expected: 110  (one per term-entry H3)

# Verify all 6 cluster H3s remain unmarked (no <!-- index --> on the line immediately following them)
for h in "Orchestration Frameworks" "Cloud AI Platforms" "Model Gateways and Routers" "Observability and Evaluation" "Inference Serving and Runtime" "Developer Platforms and Model Hosts"; do
  ln=$(grep -n "^### $h$" glossary.md | cut -d: -f1)
  next=$(sed -n "$((ln+1))p" glossary.md)
  if [[ "$next" == "<!-- index:"* ]]; then
    echo "FAIL: cluster $h was marked"
  fi
done
# Expected: no FAIL output
```

- [ ] **Step 4: Signal user to commit**

Suggested commit message:

```
Add index markers under every term-entry H3 in glossary.md

110 markers added; 6 cluster-organizer H3s in the Frameworks
section are intentionally not marked.
```

---

## Task 6: Add index markers to Frameworks bold-inline entries

**Files:**
- Modify: `glossary.md`

- [ ] **Step 1: Append `<!-- index: NAME -->` to each of the 37 bold-inline entries in the Frameworks section**

Pattern (in the Frameworks section only, between `## Frameworks, Platforms, and Runtimes` and `## A Note on Sources` after Task 3 has shifted those headers):

```markdown
**LangChain.** ... maintained by LangChain, Inc. <!-- index: LangChain -->
**LangGraph.** ... beyond what a prebuilt ReAct loop provides. <!-- index: LangGraph -->
```

The name to use in the marker is the bold text minus the trailing period, e.g.:
- `**LangChain.**` → `<!-- index: LangChain -->`
- `**Azure OpenAI Service and Azure AI Foundry.**` → `<!-- index: Azure OpenAI Service and Azure AI Foundry -->`
- `**NVIDIA NIM.**` → `<!-- index: NVIDIA NIM -->`

**Critical:** Do NOT mark `**Sources:**` lines. Those are citation lists, not entries.

**Implementation strategy:** Read the entire `glossary.md`. Within the line range from `## Frameworks, Platforms, and Runtimes` to (but not including) `## A Note on Sources`, append the marker to lines matching `^\*\*[A-Za-z]` EXCEPT `^\*\*Sources:\*\*`.

- [ ] **Step 2: Verify marker count**

```bash
grep -c "<!-- index:" glossary.md
# Expected: 147  (110 from Task 5 + 37 new from Frameworks)

# Sanity: every Frameworks bold-inline entry should now end with a marker
awk '
  /^## Frameworks, Platforms, and Runtimes$/ { in_section=1; next }
  /^## A Note on Sources$/                   { in_section=0 }
  in_section && /^\*\*[A-Za-z]/ && !/^\*\*Sources:\*\*/ {
    if (!match($0, / <!-- index: [^>]+ -->$/)) {
      print "UNMARKED:", NR, $0
      exit 1
    }
  }
' glossary.md
# Expected: no output
```

- [ ] **Step 3: Signal user to commit**

Suggested commit message:

```
Add index markers to Frameworks bold-inline entries in glossary.md
```

---

## Task 7: Create whoswho.md as a scaffold

**Files:**
- Create: `whoswho.md`

- [ ] **Step 1: Write the scaffold**

```markdown
# Who's Who in AI

A short reference for AI-insider figures whose names get name-dropped in industry conversations: founders and CEOs of AI labs, influential commentators and critics, and personalities who make news when they post. Widely-known tech figures (e.g., Mark Zuckerberg) are intentionally omitted.

Entries are populated in Phase 2 of the multi-document refactor. This file is intentionally a scaffold for now.

## Founders & Lab Leadership

*To be populated in Phase 2.*

## Notable Researchers and Engineers in Current Discourse

*To be populated in Phase 2.*

## Commentators and Critics

*To be populated in Phase 2.*
```

- [ ] **Step 2: Verify**

```bash
ls -l whoswho.md
# Expected: file exists

grep -c "^## " whoswho.md
# Expected: 3

grep -c "^### " whoswho.md
# Expected: 0  (no entries yet)
```

- [ ] **Step 3: Signal user to commit**

Suggested commit message:

```
Add whoswho.md scaffold for Phase 2 population
```

---

## Task 8: Update README.md with a Documents section

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Replace the single `glossary.md` line with a Documents section**

Current `README.md` content (relevant part):

```markdown
A working glossary of GenAI terminology, concepts, and jargon.

[`glossary.md`](./glossary.md)

## Attribution
```

Replace with:

```markdown
A working glossary of GenAI terminology, concepts, and jargon.

## Documents

- [`glossary.md`](./glossary.md) — Terms, jargon, and concepts.
- [`companies.md`](./companies.md) — AI labs and the products they ship.
- [`whoswho.md`](./whoswho.md) — AI-insider figures whose names get name-dropped in industry discussion.

*Coming in later phases: `cheatsheet.md` (terse one-liners for the most-common terms) and `index.md` (auto-generated alphabetical cross-reference).*

## Attribution
```

Use the Edit tool with `old_string` set to:

```
A working glossary of GenAI terminology, concepts, and jargon.

[`glossary.md`](./glossary.md)

## Attribution
```

and `new_string` set to:

```
A working glossary of GenAI terminology, concepts, and jargon.

## Documents

- [`glossary.md`](./glossary.md) — Terms, jargon, and concepts.
- [`companies.md`](./companies.md) — AI labs and the products they ship.
- [`whoswho.md`](./whoswho.md) — AI-insider figures whose names get name-dropped in industry discussion.

*Coming in later phases: `cheatsheet.md` (terse one-liners for the most-common terms) and `index.md` (auto-generated alphabetical cross-reference).*

## Attribution
```

- [ ] **Step 2: Verify**

```bash
grep -c '\[`glossary\.md`\]' README.md
# Expected: 1

grep -c '\[`companies\.md`\]' README.md
# Expected: 1

grep -c '\[`whoswho\.md`\]' README.md
# Expected: 1

# Confirm no DEAD links to cheatsheet.md or index.md (they should be mentioned in italics only, NOT as markdown links)
grep -E '\[`(cheatsheet|index)\.md`\]' README.md
# Expected: no output  (only italic mentions, not links)
```

- [ ] **Step 3: Signal user to commit**

Suggested commit message:

```
Update README.md with Documents section listing the new docs
```

---

## Task 9: Final end-to-end verification

**Files:**
- Read: `glossary.md`, `companies.md`, `whoswho.md`, `README.md`

- [ ] **Step 1: Run the full acceptance check**

```bash
echo "=== glossary.md ===" && wc -l glossary.md && grep -c "^### " glossary.md && grep -c "<!-- index:" glossary.md
# Expected:
#   1221 glossary.md
#   116  (H3s, includes 6 cluster organizers)
#   147  (110 term-H3 markers + 37 Frameworks bold-inline markers)

echo "=== companies.md ===" && wc -l companies.md && grep -c '^\*\*\[' companies.md && grep -c "<!-- index:" companies.md
# Expected:
#   ~52-56 lines
#   37  (bold-link entries)
#   37  (markers)

echo "=== whoswho.md ===" && wc -l whoswho.md && grep -c "^## " whoswho.md
# Expected:
#   ~15-20 lines
#   3  (three section headers)

echo "=== README.md ===" && grep -E '\[\`(glossary|companies|whoswho|cheatsheet|index)\.md\`\]' README.md
# Expected: three matches for glossary, companies, whoswho — NO matches for cheatsheet or index

echo "=== TOTAL MARKERS ===" && grep -rh "<!-- index:" glossary.md companies.md | wc -l
# Expected: 184  (147 + 37)
```

- [ ] **Step 2: Spot-check rendering**

Open `companies.md`, `whoswho.md`, and `README.md` in a markdown previewer (e.g., GitHub's web UI on the pushed branch, or VS Code preview). Confirm:
- companies.md preamble has working in-text links to `glossary.md`
- whoswho.md scaffold is presentable (not just blank)
- README Documents section renders as a tidy list with the italic "coming later" note below

- [ ] **Step 3: Phase 1 exit criteria checklist (from spec)**

Confirm each of the spec's Phase 1 exit criteria is met:

- [ ] `glossary.md` no longer contains the AI Companies and Products section
- [ ] `companies.md` exists with the section content and `<!-- index: ... -->` marker on every entry
- [ ] `glossary.md` has an `<!-- index: ... -->` marker under every term-entry H3 (and on every Frameworks bold-inline entry — Phase 1 scope expansion)
- [ ] `whoswho.md` exists as a scaffold (preamble + three section headers, zero entries)
- [ ] `README.md` Documents section links `glossary.md`, `companies.md`, `whoswho.md`
- [ ] No dead links in `README.md` (cheatsheet/index referenced only as italics, not linked)

- [ ] **Step 4: Signal user that Phase 1 is complete**

No final commit in this task — the prior 7 task commits cover everything. Report total commits made, file changes summary, and confirm Phase 1 is done.

---

## Out of scope for Phase 1

- Authoring `cheatsheet.md` (Phase 4).
- Building the index generator or `index.md` (Phase 3).
- Populating `whoswho.md` entries (Phase 2).
- Adding inline `<!-- index: ... | descriptor -->` markers for sub-concepts inside paragraphs (deferred; no specific sub-concepts identified yet).
- Reordering or rewriting any glossary content.
- Anchor generation for bold-inline entries (Phase 3 of the spec resolves this by linking to cluster H3s).
