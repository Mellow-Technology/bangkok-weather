#!/bin/sh
# Builds "build/Bangkok Radar.app".
set -eu
cd "$(dirname "$0")"
APP="build/Bangkok Radar.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS"
cp Info.plist "$APP/Contents/"
swiftc -O -swift-version 5 -target "$(uname -m)-apple-macos14.0" Sources/*.swift \
    -o "$APP/Contents/MacOS/BangkokRadar"
codesign --force --sign - "$APP"
echo "Built $APP"
