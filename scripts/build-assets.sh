#!/usr/bin/env bash
# Export favicon PNGs and the 1200x630 link-preview image from the SVG sources
# in assets/. Downloads and registers the real Space Grotesk and JetBrains Mono
# fonts with fontconfig BEFORE rendering so rsvg-convert/Pango never falls back.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
FONT_DIR="${FONT_DIR:-/tmp/opencode/tahaos-assets-fonts}"
mkdir -p "$FONT_DIR" "$ROOT/public"

if [[ ! -s "$FONT_DIR/SpaceGrotesk.ttf" ]]; then
  curl -fsSL --max-time 30 \
    -o "$FONT_DIR/SpaceGrotesk.ttf" \
    'https://github.com/google/fonts/raw/main/ofl/spacegrotesk/SpaceGrotesk%5Bwght%5D.ttf'
fi
if [[ ! -s "$FONT_DIR/JetBrainsMono.ttf" ]]; then
  curl -fsSL --max-time 30 \
    -o "$FONT_DIR/JetBrainsMono.ttf" \
    'https://github.com/google/fonts/raw/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf'
fi

cat > "$FONT_DIR/fonts.conf" <<EOF
<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <dir>$FONT_DIR</dir>
  <cachedir>$FONT_DIR/cache</cachedir>
  <include ignore_missing="yes">/etc/fonts/fonts.conf</include>
</fontconfig>
EOF

export FONTCONFIG_FILE="$FONT_DIR/fonts.conf"
fc-cache -f "$FONT_DIR" >/dev/null

for family in "Space Grotesk" "JetBrains Mono"; do
  match="$(fc-match -f '%{family}' "$family")"
  if [[ "$match" != *"$family"* ]]; then
    echo "Font not loaded: expected $family, got $match" >&2
    exit 1
  fi
  echo "Loaded font: $match ($(fc-match -f '%{file}' "$family"))"
done

cp "$ROOT/assets/favicon.svg" "$ROOT/public/favicon.svg"
rsvg-convert -w 32 -h 32 "$ROOT/assets/favicon.svg" -o "$ROOT/public/favicon-32x32.png"
rsvg-convert -w 180 -h 180 "$ROOT/assets/favicon.svg" -o "$ROOT/public/apple-touch-icon.png"
rsvg-convert -w 1200 -h 630 "$ROOT/assets/og-image.svg" -o "$ROOT/public/og-image.png"

for png in favicon-32x32.png apple-touch-icon.png og-image.png; do
  magick "$ROOT/public/$png" -strip -define png:compression-level=9 "$ROOT/public/$png"
done

echo "Exported:"
identify -format '  %f  %wx%h  %b\n' \
  "$ROOT/public/favicon-32x32.png" \
  "$ROOT/public/apple-touch-icon.png" \
  "$ROOT/public/og-image.png"

og_bytes="$(stat -c '%s' "$ROOT/public/og-image.png")"
if (( og_bytes >= 300 * 1024 )); then
  echo "og-image.png is over 300 KB ($((og_bytes / 1024)) KB)" >&2
  exit 1
fi
