import AppKit
import ServiceManagement

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate, NSMenuDelegate {
    private let refreshInterval: TimeInterval = 5 * 60
    private let retryInterval: TimeInterval = 60
    private let radarView = RadarView(frame: NSRect(x: 0, y: 0, width: 480, height: 400))
    private var window: NSWindow!
    private var timer: Timer?
    private var loading: Task<Void, Never>?
    private var lastCheck: Date?

    private var station: Station {
        get { Station(rawValue: UserDefaults.standard.string(forKey: "station") ?? "") ?? .nongChok }
        set { UserDefaults.standard.set(newValue.rawValue, forKey: "station") }
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        window = NSWindow(contentRect: radarView.frame, styleMask: [.borderless, .resizable],
                          backing: .buffered, defer: false)
        window.contentView = radarView
        window.isOpaque = false
        window.backgroundColor = .clear
        window.hasShadow = true
        window.isReleasedWhenClosed = false
        window.contentMinSize = NSSize(width: 240, height: 200)
        // Above the desktop icons, below every normal window.
        window.level = NSWindow.Level(Int(CGWindowLevelForKey(.desktopIconWindow)) + 1)
        window.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle]
        if !window.setFrameUsingName("RadarWidget"), let screen = NSScreen.main?.visibleFrame {
            window.setFrameOrigin(NSPoint(x: screen.maxX - 500, y: screen.maxY - 420))
        }
        window.setFrameAutosaveName("RadarWidget")

        let menu = NSMenu()
        menu.delegate = self
        radarView.menu = menu
        window.orderFrontRegardless()

        NSWorkspace.shared.notificationCenter.addObserver(
            self, selector: #selector(refresh), name: NSWorkspace.didWakeNotification, object: nil)
        refresh()
    }

    @objc private func refresh() {
        timer?.invalidate()
        loading?.cancel()
        let station = station
        loading = Task {
            do {
                let image = try await station.fetchImage()
                guard !Task.isCancelled else { return }
                let now = Date()
                lastCheck = now
                radarView.image = image
                window.contentAspectRatio = NSSize(width: image.width, height: image.height)
                radarView.status = "\(station.title) · checked \(time(now))"
                schedule(after: refreshInterval)
            } catch {
                guard !Task.isCancelled else { return }
                NSLog("Radar refresh failed: %@", error.localizedDescription)
                radarView.status = lastCheck.map { "\(station.title) · offline, last checked \(time($0))" }
                    ?? "\(station.title) · couldn't load, retrying"
                schedule(after: retryInterval)
            }
        }
    }

    private func schedule(after interval: TimeInterval) {
        timer = Timer.scheduledTimer(timeInterval: interval, target: self, selector: #selector(refresh),
                                     userInfo: nil, repeats: false)
        timer?.tolerance = interval / 10
    }

    private func time(_ date: Date) -> String { date.formatted(date: .omitted, time: .shortened) }

    // MARK: Menu

    func menuNeedsUpdate(_ menu: NSMenu) {
        menu.removeAllItems()
        for option in Station.allCases {
            let item = add("\(option.title) Radar", #selector(selectStation(_:)), to: menu)
            item.representedObject = option.rawValue
            item.state = option == station ? .on : .off
        }
        menu.addItem(.separator())
        add("Refresh Now", #selector(refresh), to: menu)
        add("Open Radar Website", #selector(openWebsite), to: menu)
        menu.addItem(.separator())
        add("Open at Login", #selector(toggleLogin), to: menu).state =
            SMAppService.mainApp.status == .enabled ? .on : .off
        add("Quit Bangkok Radar", #selector(quit), to: menu)
    }

    @discardableResult
    private func add(_ title: String, _ action: Selector, to menu: NSMenu) -> NSMenuItem {
        let item = menu.addItem(withTitle: title, action: action, keyEquivalent: "")
        item.target = self
        return item
    }

    @objc private func selectStation(_ item: NSMenuItem) {
        guard let raw = item.representedObject as? String, let choice = Station(rawValue: raw),
              choice != station else { return }
        station = choice
        lastCheck = nil
        radarView.image = nil
        radarView.status = "Loading \(choice.title)…"
        refresh()
    }

    @objc private func openWebsite() { NSWorkspace.shared.open(station.page) }

    @objc private func toggleLogin() {
        do {
            if SMAppService.mainApp.status == .enabled {
                try SMAppService.mainApp.unregister()
            } else {
                try SMAppService.mainApp.register()
            }
        } catch {
            NSAlert(error: error).runModal()
        }
    }

    @objc private func quit() { NSApp.terminate(nil) }
}

MainActor.assumeIsolated {
    let app = NSApplication.shared
    let delegate = AppDelegate()
    app.delegate = delegate
    app.setActivationPolicy(.accessory)
    withExtendedLifetime(delegate) { app.run() }
}
