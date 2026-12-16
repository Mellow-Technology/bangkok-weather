#!/bin/sh
# Builds "build/Bangkok Radar.app" for Apple silicon and Intel.
#
# With SIGN_IDENTITY set to a "Developer ID Application: …" identity, it's
# signed for distribution; otherwise it gets an ad-hoc signature.
set -eu
cd "$(dirname "$0")"
APP="build/Bangkok Radar.app"
EXE="$APP/Contents/MacOS/BangkokRadar"
rm -rf build
mkdir -p "$APP/Contents/MacOS"
cp Info.plist "$APP/Contents/"
for arch in arm64 x86_64; do
    swiftc -O -swift-version 5 -target "$arch-apple-macos14.0" Sources/*.swift -o "build/$arch"
done
lipo -create build/arm64 build/x86_64 -output "$EXE"
rm build/arm64 build/x86_64
if [ -n "${SIGN_IDENTITY:-}" ]; then
    codesign --force --options runtime --timestamp --sign "$SIGN_IDENTITY" "$APP"
else
    codesign --force --sign - "$APP"
fi
codesign --verify --strict "$APP"
echo "Built $APP"
