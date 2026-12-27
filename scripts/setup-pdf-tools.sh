#!/usr/bin/env bash
# Install the tools `npm run build-pdfs` needs: pandoc and weasyprint.
# macOS uses Homebrew's current versions. Debian/Ubuntu (and CI) uses the
# versions pinned below.
set -euo pipefail

PANDOC_VERSION=3.8.3
WEASYPRINT_VERSION=68.1

case "$(uname -s)" in
  Darwin)
    brew install pandoc weasyprint
    ;;
  Linux)
    arch="$(dpkg --print-architecture)"
    # When bumping PANDOC_VERSION, copy the new digests from the release page.
    case "$arch" in
      amd64) sha256=d7fac78b58b8c8da39254955eff321233ab97d74e8b2d461c0f0719a1fb5f357 ;;
      arm64) sha256=566334d71769d15dfabf6514882ad6a41d57c0400ded1b6677bd72de7ec66a3d ;;
      *) echo "Unsupported architecture: $arch" >&2; exit 1 ;;
    esac

    deb="$(mktemp --suffix=.deb)"
    trap 'rm "$deb"' EXIT
    curl -fsSL -o "$deb" \
      "https://github.com/jgm/pandoc/releases/download/$PANDOC_VERSION/pandoc-$PANDOC_VERSION-1-$arch.deb"
    echo "$sha256  $deb" | sha256sum --check --quiet

    sudo apt-get update -qq
    # DejaVu covers math symbols that Liberation lacks, such as ⊃.
    sudo apt-get install -y -qq pipx fonts-liberation fonts-dejavu-core \
      libpango-1.0-0 libpangoft2-1.0-0 libharfbuzz-subset0
    sudo dpkg -i "$deb"
    pipx install --force "weasyprint==$WEASYPRINT_VERSION"
    ;;
  *)
    echo "Unsupported OS. Install pandoc and weasyprint manually." >&2
    exit 1
    ;;
esac

pandoc --version | head -n 1
weasyprint --version
