#!/bin/zsh
# お名前.com などのサーバーにアップロードするファイル一式を作ります。
# 出力先: ひとつ上のフォルダの「pentagon-upload」（中身そのまま）と「pentagon-upload.zip」
cd "$(dirname "$0")"
OUT="../pentagon-upload"
rm -rf "$OUT" "$OUT.zip"
mkdir -p "$OUT"
cp *.html "$OUT/"
cp -R assets "$OUT/assets"
find "$OUT" -name ".DS_Store" -delete
(cd "$OUT" && zip -q -r -X "../pentagon-upload.zip" . -x "*.DS_Store")
echo "できました:"
echo "  フォルダ: $(cd "$OUT" && pwd)"
echo "  zip:      $(cd "$OUT/.." && pwd)/pentagon-upload.zip"
[ -t 0 ] && open "$(cd "$OUT/.." && pwd)"
