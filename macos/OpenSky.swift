import AppKit
import Combine
import ApplicationServices
import SwiftUI

struct Setup: View {
    @State private var accessibility = AXIsProcessTrusted()
    @State private var recording = CGPreflightScreenCaptureAccess()
    private let refresh = Timer.publish(every: 1, on: .main, in: .common).autoconnect()

    var body: some View {
        VStack(spacing: 14) {
            Image(nsImage: NSImage(named: "OpenSky") ?? NSApp.applicationIconImage)
                .resizable().frame(width: 92, height: 92)
            Text("Set up OpenSky").font(.system(size: 26, weight: .bold))
            Text("Choose what your agent can do on this Mac.")
                .foregroundStyle(.secondary)
            VStack(spacing: 0) {
                row("cursorarrow.click", "Accessibility", "Click and type in your apps.", accessibility) {
                    let key = kAXTrustedCheckOptionPrompt.takeUnretainedValue() as String
                    _ = AXIsProcessTrustedWithOptions([key: true] as CFDictionary)
                    settings("Accessibility")
                }
                Divider()
                row("macwindow", "Screen Recording", "See your screen for visual tasks.", recording) {
                    if !CGRequestScreenCaptureAccess() { settings("ScreenCapture") }
                }
            }
            .padding(.horizontal, 16)
            .background(.quaternary, in: RoundedRectangle(cornerRadius: 14))
            Text("OpenSky runs Cua Driver locally. In System Settings, select OpenSky. If macOS asks, quit and reopen OpenSky.")
                .font(.callout).foregroundStyle(.secondary)
                .fixedSize(horizontal: false, vertical: true)
            HStack {
                Button("Quit OpenSky") { NSApp.terminate(nil) }
                Spacer()
                Button(accessibility && recording ? "Done" : "Not Now") {
                    NSApp.keyWindow?.close()
                }.keyboardShortcut(.defaultAction)
            }.padding(.top, 6)
        }
        .padding(28).frame(width: 470)
        .onReceive(refresh) { _ in
            accessibility = AXIsProcessTrusted()
            recording = CGPreflightScreenCaptureAccess()
        }
    }

    private func settings(_ pane: String) {
        if let url = URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_\(pane)") {
            NSWorkspace.shared.open(url)
        }
    }

    private func row(_ icon: String, _ title: String, _ detail: String,
                     _ enabled: Bool, action: @escaping () -> Void) -> some View {
        HStack(spacing: 12) {
            Image(systemName: icon).font(.title2).foregroundStyle(.blue).frame(width: 28)
            VStack(alignment: .leading, spacing: 3) {
                Text(title).fontWeight(.semibold)
                Text(detail).font(.callout).foregroundStyle(.secondary)
            }
            Spacer()
            if enabled {
                Label("Allowed", systemImage: "checkmark.circle.fill").foregroundStyle(.green)
            } else {
                Button("Review…", action: action).accessibilityLabel("Review \(title)")
            }
        }.padding(.vertical, 16)
    }
}

final class Host: NSObject, NSApplicationDelegate {
    private let driver = Process()
    private var status: NSStatusItem!
    private lazy var window: NSWindow = {
        let window = NSWindow(contentViewController: NSHostingController(rootView: Setup()))
        window.title = "OpenSky"
        window.styleMask = [.titled, .closable]
        window.isReleasedWhenClosed = false
        window.center()
        return window
    }()

    func applicationDidFinishLaunching(_ notification: Notification) {
        status = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
        status.button?.image = NSImage(systemSymbolName: "cursorarrow", accessibilityDescription: "OpenSky")
        let menu = NSMenu()
        let setup = menu.addItem(withTitle: "OpenSky Settings…", action: #selector(showSetup), keyEquivalent: ",")
        setup.target = self
        menu.addItem(withTitle: "Quit OpenSky", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        status.menu = menu
        do {
            try startDriver()
            if !AXIsProcessTrusted() || !CGPreflightScreenCaptureAccess() { showSetup() }
        } catch {
            NSAlert(error: error).runModal()
            NSApp.terminate(nil)
        }
    }

    private func startDriver() throws {
        let files = FileManager.default
        let folder = files.homeDirectoryForCurrentUser.appendingPathComponent("Library/Application Support/OpenSky")
        try files.createDirectory(at: folder, withIntermediateDirectories: true,
                                  attributes: [.posixPermissions: 0o700])
        driver.executableURL = Bundle.main.bundleURL.appendingPathComponent("Contents/Helpers/CuaDriver.app/Contents/MacOS/cua-driver")
        driver.arguments = ["serve", "--embedded", "--host-bundle-id", Bundle.main.bundleIdentifier!,
                            "--socket", folder.appendingPathComponent("driver.sock").path,
                            "--pid-file", folder.appendingPathComponent("driver.pid").path,
                            "--permission-mode", "standard",
                            "--cursor-theme", "dev.opensky.pointer", "--cursor-reduced-motion", "on",
                            "--glide-ms", "150", "--dwell-ms", "70", "--idle-hide-ms", "1600"]
        var env = ProcessInfo.processInfo.environment
        env["CUA_DRIVER_CURSOR_THEME_DIR"] = Bundle.main.resourceURL!.path
        env["CUA_DRIVER_WINDOW_CHANGE_TIMEOUT_MS"] = "250"
        env["CUA_DRIVER_WINDOW_CHANGE_POLL_MS"] = "50"
        driver.environment = env
        driver.terminationHandler = { _ in
            DispatchQueue.main.async { NSApp.terminate(nil) }
        }
        try driver.run()
    }

    @objc private func showSetup() {
        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        showSetup()
        return true
    }

    func applicationWillTerminate(_ notification: Notification) {
        if driver.isRunning { driver.terminate() }
    }
}

let host = Host()
let app = NSApplication.shared
app.delegate = host
app.run()
