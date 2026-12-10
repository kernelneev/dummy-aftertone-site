# Aftertone current engineering handoff

## Start here

This document describes the **2.7.4** Windows build on branch `work/typie-avatar` in the private repository https://github.com/kernelneev/aftertone-private-backup. Use `git rev-list -n 1 v2.7.4` to resolve the release source. The verified public 2.7.3 rollback is built from `68d317ec`. The historical November 28 handoff remains in [context.md](context.md).

This branch includes the later lyrics and shared Clock Player backdrop changes. It does not add Word Cascade or Ember. Both names were explicitly checked in this checkout and are absent from its selectable features. Prior chat requests do not establish that a feature was implemented.

Start the next performance pass with the remaining native resize gaps on an integrated-GPU laptop. Measure native bounds separately from WebView animation frames. See [2.7.4 release checks](docs/release-2.7.4.md).

## Build and run

Use Windows x64 with .NET Framework 4.8, Windows PowerShell 5.1, the Framework64 C# compiler, Windows WinMetadata under System32, Git, Node 22.12 or newer, npm, WebView2 Evergreen, and Rust/Cargo with the x64 Windows MSVC toolchain and linker. Python Windows interaction checks use Python 3.11, Pillow and psutil. FFmpeg and ffplay supply disposable audio and video fixtures. Internet access is needed for locked npm, NuGet and Cargo dependencies.

```powershell
git clone https://github.com/kernelneev/aftertone-private-backup.git
Set-Location aftertone-private-backup
git switch --detach v2.7.4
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

Portable output is `release/Aftertone-2.7.4-Windows-x64.exe`. Installer output is `release/installer/Aftertone-2.7.4-Windows-x64-Setup.exe`. The package is unsigned. Runtime provisioning belongs to the installer pipeline. Run one native interaction harness at a time because they share an isolated QA profile and the Windows pointer.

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

The distribution page is https://aftertone-vercel.vercel.app/download.html. Its [direct 2.7.4 installer](https://njtavuztiosfch0j.public.blob.vercel-storage.com/releases/v2.7.4/Aftertone-2.7.4-Windows-x64-Setup.exe) and the [GitHub release mirror](https://github.com/kernelneev/dummy-aftertone-site/releases/tag/v2.7.4) serve the same 126,227,217-byte file with SHA-256 `cea09870c9197992935a10d0c2358543667d38abb83669b4098e45895507cd05`. See [the 2.7.4 release checks](docs/release-2.7.4.md) for installer and performance results. The 2.7.3 rollback remains available from [the public release](https://github.com/kernelneev/dummy-aftertone-site/releases/tag/v2.7.3). Push website changes to the existing site's main branch and run `npx vercel deploy --prod --yes` from its linked checkout. Verify the live page, installer checksum, and `/aftertonecontext.md` after deployment.
