#!/bin/bash
# Installs (or updates) MeepLab on a Mac: downloads the latest version from GitHub into Applications and opens it.
# Downloaded this way (not by a browser), macOS doesn't ask "Apple could not verify…" the first time.
# Usage: curl -fsSL https://meeplab-gg.vercel.app/install.sh | bash
set -euo pipefail
URL="https://github.com/13rianVargas/MeepLab/releases/latest/download/MeepLab-install.zip"
DEST="/Applications/MeepLab.app"
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

[[ $(uname) == Darwin ]] || { echo "This installer is for macOS. On Windows, get MeepLab from the Microsoft Store: https://meeplab-gg.vercel.app"; exit 1; }
echo "Downloading MeepLab…"
curl -fL --progress-bar "$URL" -o "$TMP/MeepLab.zip"
ditto -x -k "$TMP/MeepLab.zip" "$TMP"
[[ -d "$TMP/MeepLab.app" ]] || { echo "The download didn't contain the app. Try again, or download it from https://meeplab-gg.vercel.app"; exit 1; }
# Replaces an older copy (quits it first); your games and settings live elsewhere and stay.
# (gg.meeplab.app since 0.4.6, gg.draft.app before.)
for id in gg.meeplab.app gg.draft.app; do
  osascript -e "if application id \"$id\" is running then tell application id \"$id\" to quit" >/dev/null 2>&1 || true
done
sleep 1
rm -rf "$DEST"
ditto "$TMP/MeepLab.app" "$DEST"
# The app was called MeepLab.gg (and Draft.gg before that): an old copy goes to the Trash so there's only one.
for old in "/Applications/MeepLab.gg.app" "/Applications/Draft.gg.app"; do
  [[ -d $old ]] && mv "$old" "$HOME/.Trash/$(basename "$old" .app) $(date +%H%M%S).app" 2>/dev/null || true
done
xattr -dr com.apple.quarantine "$DEST" 2>/dev/null || true
open "$DEST"
echo "MeepLab is in Applications and open. From now on it updates itself."
