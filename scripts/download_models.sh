#!/bin/bash
# Downloads the Kokoro-82M ONNX model + voice pack (~340 MB) into <repo>/models (gitignored).
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd); M=${KOKORO_DIR:-$ROOT/models}; mkdir -p "$M"
BASE=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -s "$M/$f" ] || curl -L --fail -o "$M/$f" "$BASE/$f"
done
ls -la "$M"
