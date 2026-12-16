# Bangkok Radar

A macOS desktop widget showing the latest Bangkok weather radar image from
https://weather.bangkok.go.th/Radar/ (BMA Drainage and Sewerage Department).

Build with `./build.sh` (needs Xcode or its command line tools, macOS 14+), then move
`build/Bangkok Radar.app` to `/Applications` and open it.

- Refreshes every 5 minutes and on wake; retries every minute after a failure.
- Drag to move, drag an edge to resize.
- Right-click to switch station, refresh, open at login or quit.

The image is a plain JPEG request that needs a `Referer` header; see `Sources/RadarLoader.swift`.

## Website and releases

The [website](https://mellow-technology.github.io/bangkok-weather/) is in `site/`, a static Next.js
site built with [GUI Mellow](https://github.com/Mellow-Technology/gui-mellow). Run it with
`cd site && bun install && bun run dev`. Its English and Thai text is in `site/content/`. Pushing changes to `main` publishes it.

GitHub Actions builds the app on every change. To release it, set the version in `Info.plist` and
push a matching tag, such as `v1.1`.

## License

LGPL-3.0-or-later. See [COPYING.LESSER](COPYING.LESSER), which adds permissions to the GPL in
[COPYING](COPYING). The license covers this app's code, not the radar images.
