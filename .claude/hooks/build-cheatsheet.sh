#!/usr/bin/env bash
# Regenerate cheatsheet.md from glossary.md, companies.md, whoswho.md.
# Fired by the Stop hook so the cheatsheet is fresh at the end of every turn.
set -u

cd "$CLAUDE_PROJECT_DIR" || exit 0

# Capture stderr; npm run build-cheatsheet writes "Warning: duplicate term ..."
# to stderr on success — known noise. Only surface stderr if the build fails.
err="$(npm run build-cheatsheet --silent 2>&1 >/dev/null)"
status=$?
if [ "$status" -ne 0 ]; then
  printf '%s\n' "$err" >&2
fi

# Always exit 0: a Stop hook with non-zero exit can disrupt session end.
exit 0
