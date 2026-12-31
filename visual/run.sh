#!/bin/sh
set -eu
version=$(node -p "require('@playwright/test/package.json').version")
mkdir -p visual/snapshots test-results
exec docker run --rm --platform linux/amd64 --network none --shm-size=1g \
  -v "$PWD/node_modules:/site/node_modules:ro" -v "$PWD/dist:/site/dist:ro" \
  -v "$PWD/visual:/site/visual:ro" -v "$PWD/visual/snapshots:/site/visual/snapshots" \
  -v "$PWD/test-results:/site/test-results" -w /site \
  "mcr.microsoft.com/playwright:v$version-noble" \
  node node_modules/@playwright/test/cli.js test --config visual/playwright.config.ts "$@"
