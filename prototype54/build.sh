#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")" && pwd)"
out="$root/dist"
mkdir -p "$out"
src="$(mktemp -d)"
trap 'rm -rf "$src"' EXIT
git -C "$src" init -q
git -C "$src" remote add origin https://github.com/festvox/flite.git
git -C "$src" fetch --depth=1 origin e9e2e37c329dbe98bfeb27a1828ef9a71fa84f88
git -C "$src" checkout -q --detach FETCH_HEAD
# The old upstream config.sub may lack the WebAssembly target.
if [ -f /usr/share/misc/config.sub ]; then cp /usr/share/misc/config.sub "$src/config/config.sub" 2>/dev/null || true; fi
cd "$src"
printf '%s\n' 'LEXES = cmulex' 'LANGS = usenglish' 'VOXES = cmu_us_slt' > config/lga54.lv
emconfigure ./configure --host=wasm32-unknown-emscripten --disable-shared --disable-sockets --with-audio=none --with-lang=usenglish --with-lex=cmulex --with-vox=cmu_us_slt --with-langvox=lga54 CC=emcc AR=emar RANLIB=emranlib CFLAGS="-O3 -DCST_AUDIO_NONE"
emmake make -C src -j2
emmake make -C lang -j2
lib="$(find "$src/build" -type d -name lib -print -quit)"
test -n "$lib"
ls -lh "$lib"
emcc "$root/bridge.c" -I"$src/include" -O3 -L"$lib" -lflite_cmu_us_slt -lflite_usenglish -lflite_cmulex -lflite -lm \
  -sMODULARIZE=1 -sEXPORT_ES6=1 -sEXPORT_NAME=createVoice54 -sENVIRONMENT=web,worker,node -sALLOW_MEMORY_GROWTH=1 -sFILESYSTEM=0 \
  -sEXPORTED_FUNCTIONS='["_malloc","_free","_lga_voice_init","_lga_speak","_lga_samples","_lga_rate","_lga_channels","_lga_release","_lga_close"]' \
  -sEXPORTED_RUNTIME_METHODS='["stringToNewUTF8","HEAP16"]' -o "$out/voice54.mjs"
for f in COPYING LICENSE README; do if [ -f "$src/$f" ]; then cp "$src/$f" "$out/FLITE-$f"; fi; done
# Include voice source notice headers, even when the voice uses the engine's license.
find "$src/lang/cmu_us_slt" -maxdepth 1 -iname 'COPYING*' -o -iname 'LICENSE*' | while read -r f; do cp "$f" "$out/SLT-$(basename "$f")"; done
printf '%s\n' 'Upstream pinned: festvox/flite v2.2 e9e2e37c329dbe98bfeb27a1828ef9a71fa84f88. Experimental build, not installed in production.' > "$out/PROVENANCE.txt"
wc -c "$out"/*
