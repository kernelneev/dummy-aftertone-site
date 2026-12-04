# Automatic lyrics lookup — 2.7.3

## Failure and diagnosis

The public 2.7.2 installer still detected real Spotify sessions. Its exact LRCLIB request succeeded for several English and Hindi recordings during this investigation. Do not describe this as all Spotify access being broken, or claim a last universally working build: the lookup code in 2.7.1 and the earlier 2.7.0 backup was the same.

The reproduced defect was in recovery. An exact metadata request returning 404 fell through without updating status, leaving `Finding lyrics…` indefinitely. A title cleanup was the only fallback, and it ran only for particular title suffixes. Temporary errors were never retried for that unchanged track. Clock Player replaced both loading and failure states with its generic unavailable message. Browser media sources were also excluded by the old Spotify/AppleMusic source-name gate. LRCLIB's newer word-synced `lyricsfile` payload was ignored.

`tests/lyrics-lookup/MissRegression.cs` loads the actual native executable with a disposable HTTP handler. It failed against installed 2.7.2 with `Finding lyrics…`, then passed against 2.7.3 with `Lyrics unavailable`.

## Ownership and flow

- `App.cs`: `Poll`, `TrackArtist`, `ChangedKey`, `LoadLyrics` and the `lyricsRetry` command. Check current Windows sessions before WebView startup, listen for session/metadata/timeline changes, and re-evaluate when duration arrives separately. `AlbumArtist` is a fallback when `Artist` is empty. Track changes clear lyrics immediately. A monotonically increasing request revision rejects late responses even after an A → B → A skip.
- `LyricsLookup.cs`: a single native service shared by Settings, Desktop Lyrics and Clock Player. Requests for the same signature share one task. Successful results and provider IDs persist atomically to `lyrics-cache-v1.json` in the existing per-user data root. Keep at most 128 entries, expire positive entries after 30 days, and hold confirmed misses only in memory for 10 minutes. Temporary failures are never cached. Different views never fetch independently.
- Windows' current GSMTC metadata has no Spotify track URI/ID field. Production therefore uses normalized title, artist, album and duration; it does not invent a Spotify ID or request separate authorization. The track model also accepts a stable ID for sources that supply one. The returned LRCLIB record ID remains with the cached result.
- Exact LRCLIB lookup is followed, when necessary, by structured search with the original artist and a primary-artist variant. Unicode letters/combining marks survive normalization. Punctuation and featured/from annotations are normalized for matching; visible metadata is untouched. Match title and artist, constrain duration within 2.5 seconds, rank album agreement, and reject incompatible live/remix versions. Live-only album labels also prevent a studio timing match. Conservative rejection is preferable to displaying another recording's lyrics.
- All requests identify Aftertone, run sequentially with a 250 ms minimum gap, use a 6-second request timeout and a 22-second overall lookup budget. The exact endpoint gets one attempt; each of at most two distinct search queries gets at most two. Honor Retry-After across tracks and manual retries. Cancel obsolete lookups on track changes and close a stalled response stream on timeout. A failed quality upgrade retains an already matched plain-text result.
- `LyricsFile.cs`: bounded, typed Lyricsfile 1.0 parsing through pinned YamlDotNet 16.3.0. Reject aliases, custom tags, duplicate keys and excessive depth/size. Valid word timing becomes enhanced LRC, preserving the existing renderer pipeline. Prefer word timing, then valid line LRC, then plain text. Malformed data is not a confirmed miss. The DLL and `YamlDotNet-license.txt` are included in native and installer resources through `build.ps1` and `package.json`.
- `ui/lyrics.js`, `ui/viewer-lyrics.js`, `ui/performance.css`: display loading, confirmed miss, instrumental and temporary error distinctly. An accessible Retry lyrics button sends the current track identity; native code rejects stale requests and cooldown violations. Clicking retry does not exit the lyrics view. `electron/main.cjs` allowlists the new command.

## Reproducible checks

```powershell
npm ci
npm run build
powershell.exe -NoProfile -ExecutionPolicy Bypass -File tests/lyrics-lookup/run.ps1 -NativeExe dist/Aftertone.exe
node tests/lyrics-lookup/installed.cjs
node tests/lyrics-symbols.cjs
node tests/renderer-performance/run.cjs --output release/renderer-lyrics.json
Start-Process .\dist\Aftertone.exe -ArgumentList '--verify' -Wait
npm run installer
node tests/lyrics-lookup/installed.cjs "$env:LOCALAPPDATA\Programs\aftertone-desktop\Aftertone.exe"
```

The installed harness requires a real Spotify Windows media session on a track LRCLIB can match. It uses the existing isolated QA profile, exercises playback controls/seeking/skipping, and checks both native lyrics views against the identical lookup result. Its error UI case is explicitly a renderer fixture. The C# tests use disposable responses to prove missing/error distinctions, retry limits, rate limiting, shared work, cache restart, cancellation, recording matching and word-format handling. `LiveProbe.cs` can measure the packaged native lookup against the real provider using controlled English/Hindi metadata without printing lyric text.

The generic native verifier was also corrected: Cyan Block intentionally uses uppercase text, and size checks must open the renderer's player rather than resizing only its HWND.

## Verification boundaries

Provider coverage is limited to records LRCLIB can match; no new provider, Spotify API login or registration was introduced. Real network timeouts were observed and are reported as temporary failures. The studio/live pair and Hindi records were exercised against the real provider using controlled metadata; do not conflate those cases with physical Spotify selection unless recorded separately. Portrait/landscape and line-only Word Zoom checks use renderer fixtures. See `release-2.7.3.md` for final installed and public-download evidence.

Primary references: [LRCLIB API](https://lrclib.net/docs), [Lyricsfile specification](https://github.com/tranxuanthang/lyricsfile/blob/main/SPECIFICATION.md), [Windows media metadata](https://learn.microsoft.com/en-us/uwp/api/windows.media.control.globalsystemmediatransportcontrolssessionmediaproperties), [YamlDotNet 16.3.0](https://www.nuget.org/packages/YamlDotNet/16.3.0).
