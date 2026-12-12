#!/bin/bash
# Kalıp kapısı tek komut: bash tools/kapi.sh <depo-klasörü> <out-klasörü> <id> [<id>...]
# Her id için check/dogruluk/kurgu-denetim (--sessiz, son satır) + 5 kurgunun PNG'si (<out>/<id>.png).
# Çıktı kısa: "OK <id>" ya da hata satırları. PNG'ye MUTLAKA Read ile bak (5 kurgu).
WT=${1%/}/; OUT=$2; shift 2; mkdir -p "$OUT"; D=$(dirname "$(readlink -f "$0")")
PW=${PW:-playwright}  # playwright global kuruluysa NODE_PATH=$(npm root -g) ile çalıştır
for id in "$@"; do
  hata=0
  for t in check dogruluk kurgu-denetim; do
    o=$(cd "$WT" && node tools/$t.js --id "$id" --sessiz 2>&1); r=$?
    if [ $r -ne 0 ] || [ -n "$(echo "$o" | grep -iE 'hata|bulgu|uyar|error' | grep -vE '\b0 (hata|bulgu|uyar)')" ]; then echo "[$t] $id:"; echo "$o" | tail -5; hata=1; fi
  done
  OUT=$OUT node "$D/onizleme.js" "$id" >/dev/null 2>&1 && node "$D/ekran.js" "$(readlink -f "$OUT")/onizleme-$id.html" "$OUT/$id.png" $PW >/dev/null 2>&1 || { echo "[png] $id üretilemedi"; hata=1; }
  [ $hata -eq 0 ] && echo "OK $id -> $OUT/$id.png"
done
