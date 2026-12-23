import Cocoa
import WebKit

func validSourceURL(_ url: URL, engine: Bool) -> Bool {
    let local = ["localhost", "127.0.0.1", "::1", "[::1]"].contains(url.host?.lowercased() ?? "")
    return url.user == nil && url.password == nil && (url.scheme == "https" || (engine && local && url.scheme == "http"))
}
final class SourceRedirects: NSObject, URLSessionTaskDelegate {
    let original: URL
    let engine: Bool
    init(_ original: URL, engine: Bool) { self.original = original; self.engine = engine }
    func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse, newRequest request: URLRequest, completionHandler: @escaping (URLRequest?) -> Void) {
        guard let url = request.url, validSourceURL(url, engine: engine) else { completionHandler(nil); return }
        if engine && (url.scheme != original.scheme || url.host != original.host || url.port != original.port) { completionHandler(nil); return }
        completionHandler(request)
    }
}
final class ReaderHost: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKScriptMessageHandler, WKUIDelegate {
    var window: NSWindow!
    var web: WKWebView!
    var captured = false
    let root = Bundle.main.bundleURL.pathExtension == "app" ? Bundle.main.resourceURL! : URL(fileURLWithPath: CommandLine.arguments[0]).deletingLastPathComponent()
    var screenshot: String? {
        guard let i = CommandLine.arguments.firstIndex(of: "--screenshot"), i + 1 < CommandLine.arguments.count else { return nil }
        return CommandLine.arguments[i + 1]
    }
    func applicationDidFinishLaunching(_ notification: Notification) {
        NSApp.setActivationPolicy(screenshot == nil ? .regular : .accessory)
        let config = WKWebViewConfiguration()
        config.userContentController.add(self, name: "ready")
        config.userContentController.add(self, name: "sourceRequest")
        config.preferences.setValue(false, forKey: "javaScriptCanOpenWindowsAutomatically")
        web = WKWebView(frame: NSRect(x: 0, y: 0, width: 1440, height: 960), configuration: config)
        web.navigationDelegate = self
        web.uiDelegate = self
        window = NSWindow(contentRect: web.frame, styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
        window.title = "Komorebi — Your next chapter"
        window.minSize = NSSize(width: 880, height: 650)
        window.contentView = web
        window.center()
        if screenshot == nil {
            window.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
        } else {
            window.orderFront(nil)
        }
        web.loadFileURL(root.appendingPathComponent("dist/index.html"), allowingReadAccessTo: root)
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        if screenshot != nil {
            web.evaluateJavaScript("(()=>{let n=0;const step=()=>{if(++n>=120)window.webkit.messageHandlers.ready.postMessage('ready');else requestAnimationFrame(step)};requestAnimationFrame(step)})()")
            DispatchQueue.main.asyncAfter(deadline: .now() + 12) { self.capture() }
        }
    }
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        if message.name == "ready" { capture(); return }
        guard message.name == "sourceRequest", let data = message.body as? [String: String],
              let id = data["id"], id.count <= 128, let address = data["url"],
              let url = URL(string: address), validSourceURL(url, engine: data["engine"] == "true") else { return }
        let config = URLSessionConfiguration.ephemeral
        config.httpShouldSetCookies = false
        config.timeoutIntervalForRequest = 60
        config.timeoutIntervalForResource = 60
        let engineRequest = data["engine"] == "true"
        let session = URLSession(configuration: config, delegate: SourceRedirects(url, engine: data["engine"] == "true"), delegateQueue: nil)
        var request = URLRequest(url: url)
        request.setValue("application/json, application/yaml, text/plain, */*", forHTTPHeaderField: "Accept")
        if data["engine"] == "true" && data["method"] == "POST" {
            request.httpMethod = "POST"
            if let encoded = data["bodyBase64"], !encoded.isEmpty, encoded.count <= 28_000_000 {
                request.httpBody = Data(base64Encoded: encoded)
            } else if let body = data["body"], body.utf8.count <= 5_000_000 {
                request.httpBody = body.data(using: .utf8)
            }
            if let type = data["contentType"], type.count < 200, !type.contains("\r"), !type.contains("\n") {
                request.setValue(type, forHTTPHeaderField: "Content-Type")
            }
        }
        session.dataTask(with: request) { data, response, error in
            var body = ""
            var issue = ""
            if let error = error { issue = error.localizedDescription }
            else if let response = response as? HTTPURLResponse {
                if let finalURL = response.url, !validSourceURL(finalURL, engine: engineRequest) { issue = "The source redirected to an unsupported address." }
                else if !(200...299).contains(response.statusCode) { issue = "The source returned HTTP \(response.statusCode)." }
                else if let data = data, data.count <= 5_000_000, let text = String(data: data, encoding: .utf8) { body = text }
                else { issue = "The source file is too large or is not a UTF-8 source document." }
            } else { issue = "Could not read the source response." }
            let arguments = (try? JSONSerialization.data(withJSONObject: [id, body, issue])).flatMap { String(data: $0, encoding: .utf8) } ?? "[]"
            DispatchQueue.main.async { self.web.evaluateJavaScript("window.__komorebiSourceReply?.(...\(arguments))") }
        }.resume()
        session.finishTasksAndInvalidate()
    }
    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping ([URL]?) -> Void) {
        let panel = NSOpenPanel()
        panel.allowsMultipleSelection = parameters.allowsMultipleSelection
        panel.canChooseFiles = true
        panel.canChooseDirectories = false
        panel.beginSheetModal(for: window) { response in completionHandler(response == .OK ? panel.urls : nil) }
    }
    func capture() {
        guard !captured, let output = screenshot else { return }
        captured = true
        let configuration = WKSnapshotConfiguration()
        configuration.afterScreenUpdates = true
        web.takeSnapshot(with: configuration) { image, error in
            guard let tiff = image?.tiffRepresentation, let bitmap = NSBitmapImageRep(data: tiff), let png = bitmap.representation(using: .png, properties: [:]) else {
                fputs("Screenshot failed: \(String(describing: error))\n", stderr)
                exit(1)
            }
            do {
                let url = URL(fileURLWithPath: output)
                try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
                try png.write(to: url)
                NSApp.terminate(nil)
            } catch { fputs("Screenshot failed: \(error)\n", stderr); exit(1) }
        }
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
}
let app = NSApplication.shared
let host = ReaderHost()
app.delegate = host
app.run()
