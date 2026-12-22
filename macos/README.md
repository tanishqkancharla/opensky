# OpenSky for macOS

OpenSky.app owns the setup window and runs a signed copy of upstream
CuaDriver.app in [embedded mode](https://cua.ai/docs/cua-driver/reference/cli/serve-and-configure).
The binary is unchanged. The menu bar arrow opens settings and lets you quit.
The driver uses standard mode and a separate socket under
`~/Library/Application Support/OpenSky`.

## Build and run

Use macOS 13 or later, Xcode Command Line Tools, Node.js 22.19+ and a signed
upstream CuaDriver.app with embedded mode. Tested with upstream 0.82.1.
From the repository root, quit any earlier OpenSky build and run

```sh
npm ci
npm run build:mac -- /Applications/CuaDriver.app
export OPENSKY_APP_PATH="$PWD/build/OpenSky.app"
node dist/cli.js doctor
```

The build verifies Cua's signing identity and creates an ad hoc signed app
for local development. Set `OPENSKY_SIGN_IDENTITY` to a signing identity for
a signed build. Local builds are not notarized. Rebuilding may require
permission review again. Avoid moving the app after granting access.

You can also put OpenSky.app in `/Applications` or `~/Applications` for
automatic discovery. Clear old binary, driver app and socket overrides first.
Explicit driver configuration takes priority over OpenSky.app. Restart any
existing REPL server after changing the host.

Doctor starts the host and reads its permission status. In the setup window,
choose **Review** for the permissions you want to grant to **OpenSky**. Use
the macOS controls to choose the apps it can control. Screen Recording lets
the driver capture screen content. Quit and reopen OpenSky if macOS requests
it. Old Cua Driver grants apply only to the standalone app. In
`doctor --json`, check that `permissions.source.responsible_bundle_id` is
`dev.opensky.desktop`. The bundled executable path still includes CuaDriver.

## Connect a client

Once doctor reports ready, launch `node dist/cli.js mcp` through your
[MCP client](../docs/mcp.md) or start a [REPL](../docs/target-api.md).
Pass `OPENSKY_APP_PATH` to that client too if the build is outside
Applications. Restart existing connections after switching driver hosts.

## Live agent cursor

OpenSky.app ships a [compact rounded pointer](cursor.mjs) for its embedded
driver. The tip marks the action target. The artwork stays the same when
the agent clicks, types or scrolls. Reduced motion suppresses idle bobbing
and rotation. The driver is configured for a 150 ms glide, 70 ms click
dwell and 1.6 s idle timeout.

The build compiles the [upstream v2 theme](https://github.com/trycua/cua/blob/cua-driver-rs-v0.82.1/libs/cua-driver/docs/cursor-themes.md)
into the app resources and compares all twelve rendered states with idle.
The host sets the theme directory for its child process only. Existing
standalone drivers, benchmark sockets and the system mouse pointer keep
their settings. Quit and reopen the rebuilt app to use the new theme.

## Icon

Run `npm run icon` to regenerate the two 1024 px assets. The renderer samples
[cloud artwork](Clouds.png) on a 128 × 128 grid and applies an 8 × 8 Bayer
matrix to produce [Sky.png](Sky.png), the cursor-free dithered background.
[Cursor.svg](Cursor.svg) defines the lens shape. [glass.mjs](glass.mjs)
adapts the displacement technique in [Aave’s Building Glass for the Web](https://aave.com/design/building-glass-for-the-web)
to a static image. The gradient of the smoothed silhouette bends the sky
pixels per color channel and determines where the highlights fall. The
[compositor](icon.mjs) adds a domed surface, a translucent lip and a soft
shadow. The macOS build converts [OpenSky.png](OpenSky.png) to ICNS.
