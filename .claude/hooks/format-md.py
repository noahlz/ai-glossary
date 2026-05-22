#!/usr/bin/env python3
"""Auto-format Markdown files for this repo.

Dual mode:
  - Hook mode (no argv args): reads Claude Code PostToolUse JSON event on
    stdin, extracts tool_input.file_path, formats it if it ends with .md.
    Exits 0 silently for non-.md files or missing paths.
  - CLI mode (argv args): each positional arg is treated as a path to format.

All transforms are idempotent — running twice produces the same output as once.
Files are rewritten only when content actually changes.
"""

import json
import os
import re
import sys
from typing import List


# Lines that start a glossary-style entry: **[Name](url).** ...
ENTRY_LINE_RE = re.compile(r"^\*\*\[")

# Lines that start with a bold-label header: **Label:** ...
# Requires the first char after ** to be uppercase A-Z so it does not also
# match **[...]( links handled by ENTRY_LINE_RE.
BOLD_LABEL_LINE_RE = re.compile(r"^\*\*[A-Z][^*]+:\*\*")

# Trailing ". <!-- index: ..." → " <!-- index: ..." (entries should not end
# with a period before the index comment).
INDEX_TRAILING_PERIOD_RE = re.compile(r"\.\s*(<!--\s*index:)")


def format_text(text: str) -> str:
    lines = text.split("\n")

    # 1+2. Insert a blank line before any entry-line or bold-label-line whose
    # previous line is non-empty. Walking with an output buffer keeps the
    # logic O(n) and avoids list mutation pitfalls.
    split_entries: List[str] = []
    for line in lines:
        is_entry = ENTRY_LINE_RE.match(line) or BOLD_LABEL_LINE_RE.match(line)
        if is_entry and split_entries and split_entries[-1].strip() != "":
            split_entries.append("")
        split_entries.append(line)

    # 4. Insert a blank line before any > callout whose previous line is
    # non-empty and not itself a > line.
    split_blockquotes: List[str] = []
    for line in split_entries:
        if line.startswith(">") and split_blockquotes:
            prev = split_blockquotes[-1]
            if prev.strip() != "" and not prev.startswith(">"):
                split_blockquotes.append("")
        split_blockquotes.append(line)

    # 3. Strip trailing period before <!-- index: ... -->.
    # 5. Strip trailing whitespace on every line.
    stripped = [
        INDEX_TRAILING_PERIOD_RE.sub(r" \1", line).rstrip()
        for line in split_blockquotes
    ]

    # 6. Collapse 2+ consecutive blank lines into one.
    collapsed: List[str] = []
    prev_blank = False
    for line in stripped:
        blank = line == ""
        if blank and prev_blank:
            continue
        collapsed.append(line)
        prev_blank = blank

    # 7. Exactly one trailing newline.
    while collapsed and collapsed[-1] == "":
        collapsed.pop()
    return "\n".join(collapsed) + "\n"


def format_file(path: str) -> bool:
    """Format one file. Returns True if the file was changed."""
    try:
        with open(path, "r", encoding="utf-8") as f:
            original = f.read()
    except (OSError, UnicodeDecodeError):
        return False
    updated = format_text(original)
    if updated == original:
        return False
    with open(path, "w", encoding="utf-8") as f:
        f.write(updated)
    return True


def hook_mode() -> int:
    try:
        event = json.load(sys.stdin)
    except (json.JSONDecodeError, ValueError):
        return 0
    file_path = (event.get("tool_input") or {}).get("file_path")
    if not file_path or not file_path.endswith(".md"):
        return 0
    if not os.path.isfile(file_path):
        return 0
    format_file(file_path)
    return 0


def cli_mode(paths: List[str]) -> int:
    exit_code = 0
    for path in paths:
        if not path.endswith(".md"):
            print(f"skip (not .md): {path}", file=sys.stderr)
            continue
        if not os.path.isfile(path):
            print(f"skip (not a file): {path}", file=sys.stderr)
            exit_code = 1
            continue
        changed = format_file(path)
        print(f"{'changed' if changed else 'unchanged'}: {path}")
    return exit_code


def main() -> int:
    if len(sys.argv) > 1:
        return cli_mode(sys.argv[1:])
    return hook_mode()


if __name__ == "__main__":
    sys.exit(main())
