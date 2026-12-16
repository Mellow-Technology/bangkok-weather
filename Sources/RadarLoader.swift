import AppKit

enum Station: String, CaseIterable {
    case nongChok, nongKhaem

    static let site = URL(string: "https://weather.bangkok.go.th/Radar/")!

    var title: String { self == .nongChok ? "Nong Chok" : "Nong Khaem" }

    var page: URL {
        self == .nongChok ? Self.site : Self.site.appending(path: "RadarHighResolutionNk.aspx")
    }

    func fetchImage() async throws -> CGImage {
        let handler = self == .nongChok ? "ImageHandlerNongchokHigh.ashx" : "ImageHandlerNongkamHigh.ashx"
        // The page adds a timestamp query to avoid stale copies.
        let url = Self.site.appending(path: handler)
            .appending(queryItems: [URLQueryItem(name: "t", value: String(Int(Date().timeIntervalSince1970)))])
        var request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 30)
        // The site returns 403 without this.
        request.setValue(page.absoluteString, forHTTPHeaderField: "Referer")
        let (data, response) = try await URLSession.shared.data(for: request)
        guard (response as? HTTPURLResponse)?.statusCode == 200,
              let image = NSBitmapImageRep(data: data)?.cgImage else {
            throw URLError(.badServerResponse)
        }
        return image
    }
}
