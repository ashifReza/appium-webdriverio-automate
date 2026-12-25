#!/usr/bin/env bash
# Downloads WebdriverIO's public demo app and checks it is the expected file.
set -euo pipefail

version=v2.2.0
case "${1:-}" in
  android) file=android.wdio.native.app.$version.apk; sha=fe1d605ce099c73d93f33e5cbcb0df0bea437ce57aaaaf156b3b0fa1ca54931d ;;
  ios)     file=ios.simulator.wdio.native.app.$version.zip; sha=84c7efda441f7a8ed37bb1527bae357de8a44a16f878996d52bdfd9d58a8c66a ;;
  *) echo "Usage: $0 android|ios" >&2; exit 2 ;;
esac

cd "$(dirname "$0")/.."
mkdir -p apps
[ -f "apps/$file" ] || curl --fail --location --silent --show-error --output "apps/$file" \
  "https://github.com/webdriverio/native-demo-app/releases/download/$version/$file"
echo "$sha  apps/$file" | shasum -a 256 --check
