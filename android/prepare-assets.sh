#!/usr/bin/env bash
# Menyalin public/ ke android/build-assets lalu mentranspilasi JavaScript ke target Chrome 55
# agar berjalan di WebView Android lama (Android 5.0+). Dipanggil oleh CI sebelum gradle.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf build-assets
cp -r ../public build-assets
rm -f build-assets/sw.js build-assets/.nojekyll
find build-assets/js -name "*.js" -print0 | while IFS= read -r -d '' f; do
  npx --yes esbuild@0.24.0 "$f" --target=chrome55 --charset=utf8 --log-level=warning --outfile="$f" --allow-overwrite
done
npx --yes esbuild@0.24.0 build-assets/css/style.css --target=chrome55 --log-level=warning --outfile=build-assets/css/style.css --allow-overwrite
echo "Aset siap: $(find build-assets -type f | wc -l) file"
