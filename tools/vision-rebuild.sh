#!/bin/sh
# Rebuilds the acorn photos, the faulty ones among them and the file:// bundle.
cd "$(dirname "$0")/.." && python3 tools/vision-photos.py && python3 tools/vision-traps.py && node tools/vision-bundle.mjs
