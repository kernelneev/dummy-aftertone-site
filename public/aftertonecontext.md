# Aftertone current engineering handoff

## Start here

This document describes the **2.7.6** Windows release on branch `work/typie-avatar` in the private repository https://github.com/kernelneev/aftertone-private-backup. Use `git rev-list -n 1 v2.7.6` to resolve the release source. The verified public 2.7.3 rollback is built from `68d317ec`. The historical November 28 handoff remains in [context.md](context.md).

This branch includes the later lyrics and shared Clock Player backdrop changes. It does not add Word Cascade or Ember. Both names were explicitly checked in this checkout and are absent from its selectable features. Prior chat requests do not establish that a feature was implemented.

Start the next performance pass with the remaining native resize gaps on an integrated-GPU laptop. Measure native bounds separately from WebView animation frames. See [2.7.4 release checks](docs/release-2.7.4.md).

## Build and run

Use Windows x64 with .NET Framework 4.8, Windows PowerShell 5.1, the Framework64 C# compiler, Windows WinMetadata under System32, Git, Node 22.12 or newer, npm, WebView2 Evergreen, and Rust/Cargo with the x64 Windows toolchain and linker (this local build used stable-x86_64-pc-windows-gnu with MSYS2 UCRT64). Python Windows interaction checks use Python 3.11, Pillow and psutil. FFmpeg and ffplay supply disposable audio and video fixtures. Internet access is needed for locked npm, NuGet and Cargo dependencies.

```powershell
git clone https://github.com/kernelneev/aftertone-private-backup.git
Set-Location aftertone-private-backup
git switch --detach v2.7.6
npm ci
npm run build
npm start
```

The build wrapper [electron/build.mjs](electron/build.mjs) invokes [build.ps1](build.ps1). It restores the pinned glass workspace, compiles the native helper and copies the UI. Generated dependencies and outputs are excluded from Git. Imported user recordings, credentials, and signing keys are excluded.

```powershell
node --test tests/agents/agents.test.cjs
node studio/check-beat.cjs
node tests/island-features/run.cjs
node tests/renderer-performance/run.cjs --output release/renderer-check.json
node tests/renderer-performance/run.cjs --portrait --output release/portrait-check.json
Start-Process .\dist\Aftertone.exe -ArgumentList '--verify' -Wait
npm start -- --verify-glass
npm start -- --verify-glass --restore-check
npm run portable
npm run installer
```

Portable output is `release/Aftertone-2.7.6-Windows-x64.exe`. Installer output is `release/installer/Aftertone-2.7.6-Windows-x64-Setup.exe`. The package is unsigned. Runtime provisioning belongs to the installer pipeline. Run one native interaction harness at a time because they share an isolated QA profile and the Windows pointer.

## 2.7.6 release

Audio Presets and Battery Status were removed from the Island and Settings feature list. The new Island clears its two obsolete local storage keys at startup. Focus keeps its existing timer, history, notification setting and chime, and drops only its old audio preset selection. The migration never writes to Windows volume or mute settings. The menu filters retired IDs while preserving the order and visibility of the remaining features.

The Sound Mixer still uses Core Audio for live master and per-app volume and mute. **Change output in Windows** opens the native Sound settings page. Focus gets an independent Windows resume message so timer recovery no longer relies on battery notifications. Meeting, Links, Agents and the shared Island priorities continue to work.

Build an unsigned x64 Windows installer with `npm.cmd run installer`. Run `tests/island-features/run.cjs` and `tests/island-features/native.ps1` for renderer and Core Audio checks. The native `tests/island-features/retirement.py` test seeds the installed 2.7.5 helper in its isolated QA profile, then verifies the same profile after upgrading to 2.7.6. See the [public download page](https://aftertone-vercel.vercel.app/download.html) for installer metadata and the [GitHub release](https://github.com/kernelneev/dummy-aftertone-site/releases/tag/v2.7.6) for the mirror. The 2.7.4 release is available for rollback.

## Historical 2.7.5 local Island update

Built locally from the 2.7.4 handoff base `ad3b378` plus the changes here. This build was local only. The unsigned x64 setup file is 126,260,664 bytes with SHA-256 `0e4e56dca04cd678518b28c3b500a977043dde4a64b71bc7b41c5a6d1b3cbf13`. The Electron executable, ASAR, native helper, Rust hook and six new service scripts extracted from NSIS matched the tested unpacked files.

### How the features fit together

- [ui/island-menu.js](ui/island-menu.js) adds five shortcuts alongside the existing Agents entry. Existing saved order and visibility use stable IDs. [ui/surfaces.js](ui/surfaces.js) still owns workspace selection. [ui/island-services.js](ui/island-services.js) selects one compact state. Approvals and critical alerts precede meetings, regular alerts, focus, music and persistent battery. Six alerts fit in the queue. Expanded workspaces keep their controls while a pending review can appear in the header. [App.cs](App.cs) verifies the Island WebView origin and reuses the existing compact playing width for a status. [IslandServices.cs](IslandServices.cs) routes the bounded commands. Hidden compact avatar and equalizer work stops. The existing material, size and motion settings still apply.
- **Agents** uses [electron/agents.cjs](electron/agents.cjs), [electron/agent-inventory.cjs](electron/agent-inventory.cjs), [ui/agents.js](ui/agents.js) and the [Windows relay](agents/README.md). The host starts discovery without needing the Settings pane. Installed hooks reconnect via the local relay. New hook installation still requires reviewing the provider files, and provider trust is retained. Opening Agents refreshes stale inventory. Codex and Copilot CLI provide usage where their RPC allows it. Other providers show unavailable values. External completion returns the matching pending tool to the provider by agent, session and tool ID. A disconnect or expiry returns control to the agent. ChatGPT connector prompts and other private dialogs are outside this hook protocol.
- **Meeting** runs [MeetingMode.cs](MeetingMode.cs) on a worker from the existing maintenance tick. About every four seconds when idle, or one second during calls, it checks candidate top-level windows for a leave button and an unambiguous microphone button with UI Automation Invoke support. Three missed reads clear the call. English labels in Teams, Zoom, Discord and Meet in supported browser windows are candidates. [ui/meeting.js](ui/meeting.js) shows elapsed time since detection, app controls and Windows speaker volume. Leave requires confirmation. Revalidate controls before invoking. Handle share pickers in the meeting app. Accessibility trees, background browser tabs, hidden toolbars and localized controls can limit detection. Only one call is presented. Optional quiet mode gates Aftertone previews and [TypingPacks.cs](TypingPacks.cs) without changing saved sound settings or Windows DND.
- **Audio Presets** is reachable from Sound and its menu shortcut. [ui/presets.js](ui/presets.js) stores editable defaults, custom mixes, previous and focus restore snapshots under `aftertone.mixes.v1`. [AudioPresets.cs](AudioPresets.cs) executes on the [AudioMixer.cs](AudioMixer.cs) MTA. Stable executable or application keys map to all matching sessions. Automatic presets receive session-creation callbacks even with Sound closed. Preferred output uses the optional Windows PolicyConfig multimedia endpoint interface. A disconnected output or rejected change reports an error. Keep the previous snapshot to retry restoration.
- **Links** in [ui/links.js](ui/links.js) stores up to 300 normalized web links in `aftertone.links.v1`. Add via paste, URL drop in the panel or the form. Use the tile menu to rename, pin, move, copy or remove. [LinkShelf.cs](LinkShelf.cs) validates HTTP(S) before opening. A new link triggers a request to that site for its title and same-origin icon. Fetches have size, concurrency and timeout bounds, no cookies or redirects, and skip local addresses. Unsupported or missing icons fall back to a monogram. Local storage includes URLs, so avoid saving private access links.
- **Focus** in [ui/focus.js](ui/focus.js) stores an absolute deadline or paused remainder, preferences and up to 1,000 completions in `aftertone.focus.v1`. A single timeout updates active seconds. Reopening recalculates from wall time. An optional preset has a separate restore snapshot. End, expiry or recovery attempts restoration, with a retry control for unavailable audio. Daily totals count completed sessions by finish date. When Aftertone is entirely stopped it reconciles elapsed sessions on reopening.
- **Battery** uses GetSystemPowerStatus, power-setting registrations and WM_POWERBROADCAST in [WindowsFeatures.cs](WindowsFeatures.cs). [ui/battery.js](ui/battery.js) handles reminder crossings, charger changes, enabled display modes and unavailable hardware. Preferences use `aftertone.power.v1`. The feature stores and `meetingQuiet` are per-user Island WebView local storage. QA uses its own WebView profile.

### Verification on Windows 11 Home x64 build 26300, Core i7-13620H

Run after the installer build. Use Chrome for the isolated renderer tests. The virtual desktop check briefly switches desktops and restores the original one. The combined check creates a disposable Chromium profile and plays a quiet test waveform.

```powershell
$env:CHROMIUM = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
node tests/island-features/run.cjs
node tests/island-features/run.cjs --150
node tests/island-features/run.cjs --bench
powershell.exe -NoProfile -ExecutionPolicy Bypass -File tests/island-features/native.ps1
powershell.exe -NoProfile -ExecutionPolicy Bypass -File tests/island-features/meeting.ps1
$exe = ".\release\installer\win-unpacked\Aftertone.exe"
foreach ($mode in "--verify-services","--verify-services --restore-check","--verify-island-menu","--verify-island-menu --restore-check","--verify-agents") {
  Start-Process $exe -ArgumentList "--verify-glass $mode" -Wait
  if (Test-Path "$env:TEMP\Aftertone-glass-verification\failure.txt") { throw (Get-Content "$env:TEMP\Aftertone-glass-verification\failure.txt" -Raw) }
}
py -3.11 tests/virtual-desktops/verify.py --services --resources release/installer/win-unpacked/resources/windows
py -3.11 tests/island-features/combined.py
```

178 renderer checks passed at each emulated scale, 1 and 1.5. Five relay checks passed with generated events, including real Windows hook processes. Real Windows audio tests read three endpoints, muted and applied 25% to a silent disposable app, restored it and applied 41% on relaunch. The packaged host read battery state, displayed the timer and retained it after restart. Two temporary virtual desktops preserved the same HWND, bounds, WebView and deadline. Live metadata probes returned Example Domain and a Google icon. A GitHub probe fell back to its hostname. The combined test used actual Chrome playback and Beat Glow Reference pulse with simulated call and approval states in both materials. A disposable WPF window verified button discovery and Mute → Unmute through Windows UI Automation.

Two 60-switch Chrome runs each compared the original and updated menu ↔ Sound DOM selection and layout. Median 1.0–1.1 ms on both, p95 1.5–2.0 ms before and 1.4–1.6 ms after. Five-second idle renderer task time went from 0.75–0.88 ms to 0.91–1.20 ms. JS heap went from 5.14 MiB to 5.19–5.21 MiB. These are small samples limited to the page. One packaged five-second Focus sample measured 422 ms of aggregate CPU time and 656 MiB working set across the helper and WebViews. No comparable native baseline was taken.

One packaged Classic menu restore check missed its expected state, followed by two successful full retests. Investigate if it recurs. Real conference providers, live provider authorization, physical sleep/wake, actual display DPI changes, switching or unplugging outputs, physical battery threshold crossings and running the NSIS install wizard still need testing. No public deployment was made.

## 2.7.4 release changes

- The former screen-edge window, hit area, private renderer and Settings toggle are removed. Existing profiles may still contain the old preference. Sound and Devices & Weather continue to route brightness through the same native provider.
- Native resize frames reuse the Beat Glow footprint refresh in the same frame. Playback starts and pauses resize the compact pill around its center. See [AVATAR.md](AVATAR.md) for cursor tracking, gesture reactions, the visible Settings preview handoff and upstream attribution.
- Automatic lyrics keep one shared cache and in-flight lookup. Unrealistic Windows durations no longer reject valid recordings. Matching recording metadata wins ahead of timing quality across different editions. A transient failure schedules one same-track retry after three seconds or the provider's Retry-After, whichever is later. Confirmed misses stay unavailable and manual retries remain available after a temporary error.
- The agent engine and hooks replaced after 2.7.3 are mapped in the repository's agent documentation. Aftertone's installer includes the Rust relay and its license. The Windows app remains unsigned.

## Automatic lyrics recovery in 2.7.3

`App.cs` now uses one native `LyricsLookup` service for every view. `LyricsLookup.cs` owns exact and ranked-search LRCLIB requests, bounded retries, cancellation, and an atomic per-user cache. `LyricsFile.cs` converts word-synced Lyricsfile 1.0 into the existing enhanced-LRC pipeline with pinned YamlDotNet. Windows does not expose a Spotify track ID here, so matching uses title, artist (or album artist), album and duration without login or pairing. Keep live/remix identity intact.

The reproduced 2.7.2 defect left confirmed provider misses on Finding lyrics forever. Temporary failures had no same-track recovery, and Clock Player hid lookup status behind a generic missing message. `ui/lyrics.js` and `ui/viewer-lyrics.js` now distinguish these states and offer Retry lyrics on errors. A track revision prevents stale responses, including A → B → A skips; cached data is shared across Desktop Lyrics and Clock Player. Browser sessions with usable metadata are eligible too.

See [lookup architecture, ownership, tests and verification limits](docs/lyrics-lookup.md). Run `powershell.exe -NoProfile -ExecutionPolicy Bypass -File tests/lyrics-lookup/run.ps1 -NativeExe dist/Aftertone.exe` after building. `node tests/lyrics-lookup/installed.cjs <installed-exe>` checks both views against real Spotify playback. Existing lyrics styles, seeking and backdrop lifecycle remain shared.

The exact 2.7.3 installer is 125,306,759 bytes, SHA-256 `454e55cdea77fa4a7d5373d1e97bfe13b30ab76ec1cb09f778d1b500e3effc1b`, built from `68d317ecabfbc8c507dc2d2ab82ceb19ec14bb84`. See [installed release results and lookup timings](docs/release-2.7.3.md). Installed real Spotify playback, both lyrics views, all styles, seeking and rapid skipping passed; controlled English/Hindi metadata and a studio/live pair passed against the real provider. Intermittent provider reachability remains possible and produces a retryable error.

Published December 5, 2026. A signed-out browser downloaded the exact installer through the live page and matched its SHA-256. The public installation passed the Spotify playback checks, including a same-track recovery after a provider timeout.

## What changed since the previous verified release

### Word Zoom

Implemented in [ui/word-zoom.js](ui/word-zoom.js), [ui/word-zoom.css](ui/word-zoom.css), [ui/lyrics.js](ui/lyrics.js), and [ui/app.js](ui/app.js).

One reusable word node shows a single active word. Real word timestamps take priority. When a timestamp group contains multiple space-separated words, it is divided across the group interval. Line-only lyrics are split across the line interval. Script-aware segmentation supports languages without word spaces. The readable phase fits long words, then scale and blur complete the dissolve before the next word cue. There is no outgoing duplicate layer. Playback position drives animation, including pause, seeking and track changes. A detected kick uses the existing Beat Glow event and slightly accents the word while its cue is active. Reduced motion shows a steady timed word.

The style no longer paints a permanent cream overlay. Coral is its default text color, and the existing custom word color remains available. A reference-like cream scene can be selected as a static backdrop.

Verify single-node rendering before, during and after rapid cues, sustained words, line timing, multi-word markers, track changes, pause, seek, explicit end markers, and track end. The renderer fixture exercises these conditions in Desktop Lyrics and Clock Player.

### Cutout Collage

Implemented in [ui/cutout-collage.js](ui/cutout-collage.js) and [ui/cutout-collage.css](ui/cutout-collage.css). A full phrase is measured before its first word. Heavy white words, off-white/hot-pink/pale-pink strips and small serif connectors build at their word cues. Earlier words remain anchored. Portrait reflows the phrase into shorter rows. A line-only phrase appears together. Playback time controls strip settling. Backward seek hides words that are no longer due. Clock Player reserves a band for its clock.

### Cyan Block

Implemented in [ui/cyan-block.js](ui/cyan-block.js) and [ui/cyan-block.css](ui/cyan-block.css). SVG stores one set of text geometry, reused for white and dark ink. One clipping rectangle shapes both the cyan field and the dark lettering, so a rectangle edge can cross the same letter without a second layout drifting. Words settle at fixed positions. The cyan field starts up to 220 ms ahead of the emphasized word. Line timing reveals the phrase together. Layout uses measured font metrics and adapts to viewport size. Reverse seeking reconstructs the exact reveal pose. Pixel comparisons on the Windows build verified the white and dark halves of individual glyphs.

### Orbital removal

Only the migration check retains the retired name. It maps `pref.mode === "Orbital Lyrics"` to `Word Zoom`. The main renderer persists that migration through the existing settings bridge. The shared backdrop and unrelated preference keys survive. Both pickers, renderer dispatch, stylesheet and script includes were removed. Exclusive source files were removed. Verify startup with that old value and a non-default backdrop, then reopen Settings.

### Shared Clock Player backdrops

[DesktopBackdrop.cs](DesktopBackdrop.cs), [App.cs](App.cs), [ui/desktop-backdrop.js](ui/desktop-backdrop.js), [ui/desktop-backdrop.css](ui/desktop-backdrop.css), and [ui/index.html](ui/index.html) extend the existing desktop backdrop selection to Clock Player. Its settings shortcut opens the shared picker. Static images, Windows image, cover, Black, White, Aura, local video, Automatic and external live wallpaper use the same persisted selection.

The native host delivers the active backdrop to each newly opened viewer and to existing viewers on selection changes. Clock Player's WebView serves the same bounded local media response. The renderer retains its wallpaper video through lyric, style, and media metadata changes. Wallpaper Engine continues through its existing native viewer integration. Backdrop loading and fallback are still owned by the existing desktop backdrop pipeline.

### Final stability and scheduling pass

[Effects.cs](Effects.cs) uses measured compositor wait intervals for the consecutive-immediate-return fallback. The former fixed 15 ms delay could exceed two refresh intervals on the tested 144 Hz display. Native resizing and glow still use the same scheduling loop and preserve phase.

[ui/glass-surfaces.js](ui/glass-surfaces.js) coalesces repeated invalidation into one pending frame, serializes a profile once per draw, and checks current dimensions before using a surface. A ResizeObserver's visibility set can lag a hidden view, so the current dimension check prevents painting zero-sized canvases.

## Existing architecture and ownership

The native process starts in [App.cs](App.cs) and owns Windows media sessions, window lifetime, data and input. [electron/main.cjs](electron/main.cjs) owns the settings window and launches the helper over a local child-process pipe. [electron/preload.cjs](electron/preload.cjs), [ui/platform.js](ui/platform.js), and [DesktopHost.cs](DesktopHost.cs) bridge allowlisted commands and saved keys. UI pages share [ui/index.html](ui/index.html), with role-specific initialization in [ui/app.js](ui/app.js).

Settings live under the per-user Aftertone data directory through `Player.Data`. Host settings use atomic writes. Production and QA profiles are separate. Desktop backdrop imports are owned copies under `desktop-backdrops`. Shelf entries remain references to originals. [OwnedStorage.cs](OwnedStorage.cs) bounds owned file access and cleanup.

The Island state machine is `setupIsland()` in [ui/app.js](ui/app.js). Native sizing and clipping are `Surface.SizeIsland()`, `MorphIsland()` and `IslandBounds()` in [App.cs](App.cs). [ui/island-menu.js](ui/island-menu.js) owns saved menu style/order and workspace routing. Its settings are under Island → Feature menu. Hidden shortcuts leave jobs running. Keep Settings reachable.

[AudioMixer.cs](AudioMixer.cs) enumerates and changes Windows sessions on its own MTA. [ui/audio-mixer.js](ui/audio-mixer.js) renders incremental rows, keeps drags stable, and unsubscribes on view close. Pending changes and readings are coalesced per frame. Master volume remains available with no app sessions.

[Effects.cs](Effects.cs), [BeatRim.cs](BeatRim.cs), [OutputBeat.cs](OutputBeat.cs), and [ui/beat-analysis.js](ui/beat-analysis.js) own Beat Glow and Meyda analysis. [studio/check-beat.cjs](studio/check-beat.cjs) verifies isolated kick, held bass and hat responses. Styles are Classic, Pulse, Edge Chase and Ripple. The visible Island geometry determines the notch. Clock Player coverage removes it. [ViewerExit.cs](ViewerExit.cs) owns the focused three-second Esc hold and progress. Windows raw input delivers the key events. A tap, release or application focus loss cancels.

[ui/matcher.js](ui/matcher.js) and [ui/word-symbols.json](ui/word-symbols.json) own the current symbol library and phrase-aware matching. The native symbol verification in StudioChecks.cs now explicitly exercises symbol-enabled modes, avoiding null layer references in the newer composition styles. The final pass also adds English “broken heart” and “broken hearts” phrase aliases to avoid duplicate heartbreak/heart icons. Verify with node tests/lyrics-symbols.cjs. Symbols are rendered by the existing lyric styles that support them. Word Zoom, Cutout Collage and Cyan Block have their own typography and do not insert symbol glyphs into those compositions.

Other existing features remain mapped in [context.md](context.md) and [docs/Feature-checks.md](docs/Feature-checks.md). Key ownership includes Shelf.cs/ui/shelf.js, ClipboardHistory.cs/ui/clipboard.js, ui/teleprompter.js, NetworkSpeedTest.cs/ui/speed-test.js, KeepAwake.cs/ui/keep-awake.js, CleaningMode.cs/ui/cleaning-mode.js, QuitApps.cs/ui/quit-apps.js, electron/agents.cjs/ui/agents.js, TypingPacks.cs/ui/typing-packs.js, HardwareMonitor.cs/ui/hardware-monitor.js, and IslandDesktop.cs. Windows notification mirroring remains deferred pending a trusted package identity. Existing Aftertone-owned alerts are separate.

## Verification and open work

See [docs/final-release-verification.md](docs/final-release-verification.md) for actual results, measurements, environment and unresolved checks from this pass. Reports distinguish renderer fixtures from real Windows interaction and portable packaging from installation. Avoid treating a passing JavaScript frame time as proof that the native window met the same budget.

The supplied reference videos and test recordings are local comparison inputs and are not required for a normal build. Automated renderer tests create their own backdrop stream and media state. Desktop integration recordings and screenshots stay in ignored verification output.

## Installed v2.7.2 release

The v2.7.2 installer upgraded the installed v2.7.1 copy successfully. Word Zoom, Cutout Collage and Cyan Block were checked in the installed executable in Desktop Lyrics and Clock Player. See [the installer verification](docs/release-2.7.2.md) for its exact source tag, checksum, byte size and test scope.

## Source and release workflow

Push buildable source to the private origin. Verify privacy through authenticated repository metadata and verify the branch SHA with `git ls-remote origin refs/heads/aftertone/word-zoom`. Build from the final committed tree and record its artifact checksum. Do not commit generated binaries, dependencies, signing material, credentials or user profiles.

The distribution page is https://aftertone-vercel.vercel.app/download.html. The previous [direct 2.7.4 installer](https://njtavuztiosfch0j.public.blob.vercel-storage.com/releases/v2.7.4/Aftertone-2.7.4-Windows-x64-Setup.exe) and the [GitHub release mirror](https://github.com/kernelneev/dummy-aftertone-site/releases/tag/v2.7.4) serve the same 126,227,217-byte file with SHA-256 `cea09870c9197992935a10d0c2358543667d38abb83669b4098e45895507cd05`. See [the 2.7.4 release checks](docs/release-2.7.4.md) for installer and performance results. The 2.7.3 rollback remains available from [the public release](https://github.com/kernelneev/dummy-aftertone-site/releases/tag/v2.7.3). Push website changes to the existing site's main branch and run `npx vercel deploy --prod --yes` from its linked checkout. Verify the live page, installer checksum, and `/aftertonecontext.md` after deployment.
