# Bangkok Radar

A macOS desktop widget showing the latest Bangkok weather radar image from
https://weather.bangkok.go.th/Radar/ (BMA Drainage and Sewerage Department).

Build with `./build.sh` (needs Xcode or its command line tools, macOS 14+), then move
`build/Bangkok Radar.app` to `/Applications` and open it.

- Refreshes every 5 minutes and on wake; retries every minute after a failure.
- Drag to move, drag an edge to resize.
- Right-click to switch station, refresh, open at login or quit.

The image is a plain JPEG request that needs a `Referer` header; see `Sources/RadarLoader.swift`.

## License

LGPL-3.0-or-later. See [COPYING.LESSER](COPYING.LESSER), which adds permissions to the GPL in
[COPYING](COPYING). The license covers this app's code, not the radar images.
