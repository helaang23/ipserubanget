#!/usr/bin/env bash
# Menyalin public/ ke android/build-assets lalu mentranspilasi JavaScript ke target Chrome 55
# agar berjalan di WebView Android lama (Android 5.0+). Dipanggil oleh CI sebelum gradle.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf build-assets
cp -r ../public build-assets
rm -f build-assets/sw.js build-assets/.nojekyll
# file:///android_asset tidak menerima ?v=… pada nama file: hapus penanda versi.
sed -i -E 's/\.(js|css)\?v=[0-9]+"/.\1"/g' build-assets/index.html
# Video tutorial dimuat dari situs, tidak dibundel ke APK.
rm -rf build-assets/video
find build-assets/js -name "*.js" -print0 | while IFS= read -r -d '' f; do
  npx --yes esbuild@0.24.0 "$f" --target=chrome55 --charset=utf8 --log-level=warning --outfile="$f" --allow-overwrite
done
for c in style ios dark; do npx --yes esbuild@0.24.0 "build-assets/css/$c.css" --target=chrome55 --log-level=warning --outfile="build-assets/css/$c.css" --allow-overwrite; done
echo "Aset siap: $(find build-assets -type f | wc -l) file"
