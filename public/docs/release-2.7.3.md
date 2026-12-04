# Aftertone 2.7.3 — Spotify lyrics recovery

Source/tag: `68d317ecabfbc8c507dc2d2ab82ceb19ec14bb84`, `v2.7.3`, branch `aftertone/word-zoom`, private repository https://github.com/kernelneev/aftertone-private-backup.

Build command: `npm run installer`. The tested per-user installer is `release/installer/Aftertone-2.7.3-Windows-x64-Setup.exe`, 125,306,759 bytes, SHA-256 `454e55cdea77fa4a7d5373d1e97bfe13b30ab76ec1cb09f778d1b500e3effc1b`. Aftertone remains unsigned. The existing installer pipeline validates Microsoft's WebView2 bootstrapper signature.

## Root cause and changes

The public 2.7.2 installer detected Spotify and successfully fetched some tracks, but its exact-only lookup had no terminal status after a 404 and no recovery after a transient failure for the same track. The generic Clock Player message hid the difference. Title cleanup was not a ranked fallback, sources were restricted by app-name strings, and word-level Lyricsfile data was ignored. There was no shared result cache. The historical 2.7.1 lookup code was identical; a uniquely last-working release could not be established from that history.

The replacement native service shares one request/cache across views, uses recording-aware exact/search matching, cancels obsolete work and guards response revisions. It consumes word-synced Lyricsfile safely, then LRC, then plain text. Confirmed misses, instrumentals and temporary errors have separate states; errors offer Retry lyrics. Request timeouts, retry caps, Retry-After and atomic cache storage are implemented. See [ownership and reproduction](lyrics-lookup.md).

## Verified Windows build

Windows 11 Home Single Language x64, build 26300, on the existing laptop and user account.

- Installer upgrade: exit 0; installed app 2.7.3 and native helper 2.7.3.0. YamlDotNet DLL and license present in installed resources.
- 21 focused lookup checks passed, including distinct miss/error states, bounded recovery, rate limiting across tracks, shared tasks, disk cache restart, cancellation, studio/live/remix matching, Unicode and featured artists, word-YAML parsing, and preserving plain text on a failed quality upgrade.
- The native miss regression failed against installed 2.7.2, then passed against installed 2.7.3.
- Actual Spotify playback already active at installed-app launch: Unforgettable, 941 ms reported cold lookup. Both Desktop Lyrics and Clock Player received identical content and timing metadata. Eight lyric styles used the same result. Pause, backward seek, normal Clock Player lyrics, retry UI, next-track transition and rapid skips passed. Subsequent track Honey See You returned synced lyrics.
- Real provider requests through the installed helper: English Shape of You, Hindi Tum Hi Ho and Kesariya, studio Fix You, live Fix You (Live), and a nonexistent disposable title. Kesariya and studio Fix You returned word timing; the live recording remained a distinct line-synced result. Missing title settled unavailable with no stale lyrics.
- Native suite: all lyric modes passed in Desktop and Clock Player; Compact/Standard/Large checks passed; renderer exceptions 0. Corrected the harness's lowercase assumption for Cyan Block and its missing renderer-open step before size checks.
- Renderer regression runner passed main, stage, desktop, desktopRecord and edge. English/Hinglish symbol regression passed.

## Lookup timings

Real-provider metadata probe; milliseconds, wall time including the asynchronous result. These are samples, not a provider performance guarantee.

| Recording | 2.7.2 cold | 2.7.3 installed cold | 2.7.3 cache |
| --- | ---: | ---: | ---: |
| Shape of You | 2,833 | 16,217 | 27 |
| Tum Hi Ho | 1,351 | 399 | 27 |
| Kesariya | 1,584 | 581 | 18 |
| Fix You, studio | 1,743 | 591 | 31 |
| Fix You, live | 1,373 | 567 | 21 |
| Disposable missing title | stuck beyond 26,000 | 1,161 | 16 |

The 2.7.2 implementation has no cache. Earlier same-session 2.7.3 samples were 1,123–3,760 ms cold and 10–15 ms cached. Intermittent network timeouts were observed during this pass: one resolved LRCLIB address timed out while the other responded. Both legacy .NET and WinHTTP probes could time out; curl also reproduced the failing address. A 16.2-second fallback sample above is retained rather than discarded. The app reports temporary failures and allows retry; internet/provider availability cannot be guaranteed.

## Scope and remaining checks

Hindi and studio/live cases used controlled metadata and the real provider through the installed native helper. Playback and navigation cases used the Spotify Windows media session. Fixtures covered missing lyrics, errors, rate limits, portrait and landscape layouts, and line-only Word Zoom. Windows validation used the existing Windows 11 x64 account and display configuration.

## Distribution

The existing public download page remains https://aftertone-vercel.vercel.app/download.html. For 2.7.3 its installer is hosted as a GitHub Release asset in the existing public website repository. Direct Vercel Blob uploads stalled on the current connection; earlier Blob installers remain intact for rollback. No application source was made public. The optional local updater currently points at a directory with no signed release manifest; it is not an active published feed and was not populated with unrelated desktop files.

Download the [v2.7.3 installer](https://github.com/kernelneev/dummy-aftertone-site/releases/download/v2.7.3/Aftertone-2.7.3-Windows-x64-Setup.exe).

On December 5, 2026, a fresh signed-out Chrome profile followed Download for Windows from the live homepage and downloaded the installer from the download page. The file was 125,306,759 bytes and matched the release SHA-256. A second anonymous download matched the same hash and installed successfully with exit code zero.

The first playback check from the public installation showed lyrics in both views. A later run encountered an 18,465 ms provider timeout for Money Trees, then fetched its lyrics in 3,720 ms on Retry. Both views displayed the same result. All eight styles, pause and backward seek, the next matched track, rapid skips, and the temporary error shown for another track passed. The retry controls were also checked using a renderer fixture.

Keep 2.7.2 and 2.7.1 assets and source tags for rollback. Restore the website to `19ae41e03f7deb815ee95253d36232cd901610ce` to serve 2.7.2 again, then verify its full download and checksum.
