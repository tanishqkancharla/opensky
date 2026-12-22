#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
upstream=$(realpath "${1:-/Applications/CuaDriver.app}")
codesign --verify --strict --deep -R='anchor apple generic and identifier "com.trycua.driver" and certificate leaf[subject.OU] = "YCK386LBJ7"' "$upstream"
"$upstream/Contents/MacOS/cua-driver" serve --help | grep -- '--embedded' >/dev/null || {
  echo "This Cua Driver build lacks embedded mode." >&2
  exit 1
}

node macos/icon.mjs
mkdir -p build
stage=$(mktemp -d "$PWD/build/opensky.XXXXXX")
trap 'rm -rf "$stage"' EXIT
app="$stage/OpenSky.app"
contents="$app/Contents"
icons="$stage/OpenSky.iconset"
mkdir -p "$contents"/{MacOS,Resources,Helpers} "$icons"
cp macos/Info.plist "$contents/"
node macos/cursor.mjs "$stage/pointer"
driver="$upstream/Contents/MacOS/cua-driver"
theme="$contents/Resources/dev.opensky.pointer.cua-theme"
"$driver" cursor-theme build "$stage/pointer/cursor.lottie" --output "$theme"
"$driver" cursor-theme preview "$theme" --output "$stage/preview"
for frame in "$stage/preview/"*.png; do
  cmp "$stage/preview/idle.png" "$frame" || {
    echo "The pointer must stay steady across actions." >&2
    exit 1
  }
done
for size in 16 32 128 256 512; do
  for scale in 1 2; do
    suffix=""
    if [[ "$scale" == 2 ]]; then suffix="@2x"; fi
    sips -Z "$((size*scale))" macos/OpenSky.png --out "$icons/icon_${size}x${size}${suffix}.png" >/dev/null
  done
done
iconutil -c icns "$icons" -o "$contents/Resources/OpenSky.icns"
swiftc -O -module-cache-path "$PWD/build/swift-cache" -target "$(uname -m)-apple-macosx13.0" macos/OpenSky.swift -o "$contents/MacOS/OpenSky"
ditto "$upstream" "$contents/Helpers/CuaDriver.app"
codesign --sign "${OPENSKY_SIGN_IDENTITY:--}" --options runtime "$app"
codesign --verify --strict --deep "$app"
if [[ -e build/OpenSky.app ]]; then
  mv build/OpenSky.app "$stage/previous.app"
fi
if ! mv "$app" build/OpenSky.app; then
  if [[ -e "$stage/previous.app" ]]; then mv "$stage/previous.app" build/OpenSky.app; fi
  exit 1
fi
echo "Built $PWD/build/OpenSky.app"
