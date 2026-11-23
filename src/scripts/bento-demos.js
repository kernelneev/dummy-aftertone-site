// Aftertone v2.7.0 — Bento card interactive demos
import { PRICE } from './site-config.js';

export class BentoDemos {
  constructor() {
    this.edgeVolume = null;
    this.edgeBrightness = null;
    this._init();
  }

  _init() {
    this._wireIsland();
    this._wireBeatGlow();
    this._wireClock();
    this._wireLyrics();
    this._wireDesktop();
    this._wireGlassLab();
    this._wireEdge();
    this._wireDiary();
    this._wireVideoObserver();
  }

  /* ---------- Island: peek / expand utility tray ---------- */
  _wireIsland() {
    const card = document.getElementById('card-island');
    if (!card) return;
    const expandBtn = card.querySelector('[data-island-action="expand"]');
    const tray = card.querySelector('[data-island-tray]');
    if (!expandBtn || !tray) return;
    let open = false;
    expandBtn.addEventListener('click', () => {
      open = !open;
      tray.setAttribute('data-open', open);
      expandBtn.textContent = open ? 'Collapse' : 'Peek';
    });
  }

  /* ---------- Beat Glow: pattern switcher ---------- */
  _wireBeatGlow() {
    const card = document.getElementById('card-beatglow');
    if (!card) return;
    const stage = card.querySelector('.beatglow-stage');
    const pills = card.querySelectorAll('[data-beatglow-mode]');
    const modes = ['Rim', 'Edges', 'Corners', 'Sides'];

    const renderPattern = (mode) => {
      pills.forEach((p) => {
        p.setAttribute('aria-pressed', p.dataset.beatglowMode === mode);
      });
      if (!stage) return;

      let patternSvg = '';
      if (mode === 'Edges') {
        patternSvg = `
          <line x1="28" y1="24" x2="172" y2="24" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <line x1="28" y1="196" x2="172" y2="196" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />`;
      } else if (mode === 'Corners') {
        patternSvg = `
          <path d="M 24 48 L 24 24 L 48 24" fill="none" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <path d="M 152 24 L 176 24 L 176 48" fill="none" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <path d="M 24 172 L 24 196 L 48 196" fill="none" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <path d="M 152 196 L 176 196 L 176 172" fill="none" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />`;
      } else if (mode === 'Sides') {
        patternSvg = `
          <line x1="24" y1="28" x2="24" y2="192" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <line x1="176" y1="28" x2="176" y2="192" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />`;
      } else {
        // Rim (default)
        patternSvg = `<rect id="beatRim" x="24" y="24" width="152" height="172" rx="6" fill="none" stroke="url(#glowGrad)" stroke-width="3" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />`;
      }

      stage.innerHTML = `
        <svg width="100%" height="100%" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#FFB067" />
              <stop offset="50%" stop-color="#FF5F8F" />
              <stop offset="100%" stop-color="#9A6BFF" />
            </linearGradient>
            <filter id="rimGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <rect x="8" y="8" width="184" height="204" rx="14" fill="#111113" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
          <rect x="16" y="16" width="168" height="188" rx="10" fill="#0b0b10" />
          ${patternSvg}
        </svg>
        <style>
          @keyframes beatPulse { 0%,100%{opacity:0.85;stroke-width:3;} 50%{opacity:1;stroke-width:5;} }
        </style>`;
    };

    pills.forEach((p) => {
      p.addEventListener('click', () => {
        const m = p.dataset.beatglowMode;
        if (m) renderPattern(m);
      });
    });
    renderPattern('Rim');
  }

  /* ---------- Clock: font toggle ---------- */
  _wireClock() {
    const card = document.getElementById('card-clock');
    if (!card) return;
    const pills = card.querySelectorAll('[data-clock-font]');

    const apply = (font) => {
      pills.forEach((p) => p.setAttribute('aria-pressed', p.dataset.clockFont === font));
      const clockTime = document.getElementById('clockTime');
      const clockDate = document.getElementById('clockDate');
      if (!clockTime) return;

      if (font === 'Serif') {
        clockTime.style.fontFamily = "'Instrument Serif', Georgia, 'Times New Roman', serif";
        clockTime.style.fontStyle = 'italic';
        clockTime.style.letterSpacing = '0.04em';
        clockTime.setAttribute('font-size', '38');
        if (clockDate) clockDate.style.fontFamily = "Georgia, serif";
      } else if (font === 'Mono') {
        clockTime.style.fontFamily = "'SF Mono', Consolas, 'Cascadia Code', monospace";
        clockTime.style.fontStyle = 'normal';
        clockTime.style.letterSpacing = '0.08em';
        clockTime.setAttribute('font-size', '32');
        if (clockDate) clockDate.style.fontFamily = "monospace";
      } else {
        // Modern
        clockTime.style.fontFamily = "system-ui, -apple-system, sans-serif";
        clockTime.style.fontStyle = 'normal';
        clockTime.style.letterSpacing = '0.02em';
        clockTime.setAttribute('font-size', '34');
        if (clockDate) clockDate.style.fontFamily = "var(--font-sans)";
      }
    };

    pills.forEach((p) => {
      p.addEventListener('click', () => {
        const f = p.dataset.clockFont;
        if (f) apply(f);
      });
    });
    apply('Modern');
  }

  /* ---------- Desktop: Turntable / Sleeve / Aura tabs ---------- */
  _wireDesktop() {
    const card = document.getElementById('card-desktop');
    if (!card) return;
    const stage = card.querySelector('.desktop-stage, [data-desktop-stage]');
    const tabs = card.querySelectorAll('[data-desktop-tab]');

    const apply = (scene) => {
      tabs.forEach((t) => t.setAttribute('aria-pressed', t.dataset.desktopTab === scene));
      if (!stage) return;
      if (scene === 'sleeve') {
        stage.innerHTML = `
          <svg width="100%" height="100%" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
            <rect width="300" height="220" fill="#ffffff" />
            <!-- Sliding vinyl disc (drawn behind jacket right-edge) -->
            <g transform="translate(195, 105)">
              <circle cx="0" cy="0" r="54" fill="#111113" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
              <circle cx="0" cy="0" r="44" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
              <circle cx="0" cy="0" r="34" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
              <circle cx="0" cy="0" r="18" fill="#FF5F8F"/>
              <circle cx="0" cy="0" r="4" fill="#111113"/>
            </g>
            <!-- Album jacket (drawn on top of the sliding disc, so 'Low Sun' is never clipped) -->
            <rect x="24" y="40" width="130" height="130" rx="8" fill="#141418" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
            <rect x="36" y="52" width="106" height="106" rx="4" fill="linear-gradient(135deg, #FFB067, #9A6BFF)" opacity="0.3"/>
            <circle cx="89" cy="105" r="28" fill="#FFB067" opacity="0.4"/>
            <text x="89" y="110" fill="#F5F5F7" font-family="var(--font-sans)" font-size="14" font-weight="700" text-anchor="middle">Low Sun</text>
            <text x="20" y="198" fill="#5a5a60" font-family="var(--font-sans)" font-size="12">Sleeve: vinyl slides smoothly from cover</text>
          </svg>`;
      } else if (scene === 'aura') {
        stage.innerHTML = `
          <svg width="100%" height="100%" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="auraGlowGrad" cx="35%" cy="50%" r="60%">
                <stop offset="0%" stop-color="#9A6BFF" stop-opacity="0.6"/>
                <stop offset="60%" stop-color="#FF5F8F" stop-opacity="0.25"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="300" height="220" fill="#ffffff" />
            <!-- Ambient aura glow -->
            <circle cx="95" cy="110" r="85" fill="url(#auraGlowGrad)"/>
            <!-- Cover -->
            <rect x="50" y="65" width="90" height="90" rx="8" fill="#111113" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
            <circle cx="95" cy="110" r="22" fill="#FFB067"/>
            <!-- Synced lyric column -->
            <text x="160" y="90" fill="#5a5a60" font-family="var(--font-sans)" font-size="11">Time moves slow</text>
            <text x="160" y="112" fill="#111113" font-family="var(--font-sans)" font-size="13" font-weight="700">Under the low sun</text>
            <text x="160" y="132" fill="#5a5a60" font-family="var(--font-sans)" font-size="11">Fields of gold stretch</text>
            <text x="20" y="198" fill="#5a5a60" font-family="var(--font-sans)" font-size="12">Aura: cover, player and lyrics side by side</text>
          </svg>`;
      } else {
        // Turntable
        stage.innerHTML = `
          <svg width="100%" height="100%" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="deskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#efefec" />
              </linearGradient>
              <radialGradient id="vinylGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#111113" />
                <stop offset="100%" stop-color="#0b0b10" />
              </radialGradient>
            </defs>
            <rect x="0" y="0" width="300" height="220" fill="url(#deskGrad)" />
            <rect x="20" y="20" width="24" height="24" rx="4" fill="#111113" />
            <rect x="20" y="52" width="24" height="24" rx="4" fill="#111113" opacity="0.6" />
            <rect x="52" y="20" width="24" height="24" rx="4" fill="#111113" />
            <g transform="translate(180, 110)">
              <circle cx="0" cy="0" r="52" fill="url(#vinylGrad)" />
              <circle cx="0" cy="0" r="42" fill="none" stroke="#111113" stroke-width="2" opacity="0.3" />
              <circle cx="0" cy="0" r="18" fill="#FF5F8F" />
              <circle cx="0" cy="0" r="4" fill="#ffffff" />
              <line x1="-50" y1="-50" x2="-10" y2="2" stroke="#111113" stroke-width="2.5" stroke-linecap="round" />
              <circle cx="-50" cy="-50" r="4" fill="#111113" />
            </g>
            <text x="20" y="198" fill="#5a5a60" font-family="var(--font-sans)" font-size="12">Turntable: record player beneath desktop icons</text>
          </svg>`;
      }
    };

    tabs.forEach((t) => {
      t.addEventListener('click', () => {
        apply(t.dataset.desktopTab);
      });
    });
    apply('turntable');
  }

  /* ---------- Lyrics: style switcher ---------- */
  _wireLyrics() {
    const card = document.getElementById('card-lyrics');
    if (!card) return;
    const stage = card.querySelector('.lyrics-stage');
    const pills = card.querySelectorAll('.bento-controls .bento-pill');

    const apply = (styleName) => {
      pills.forEach((p) => p.setAttribute('aria-pressed', p.textContent.trim() === styleName));
      if (!stage) return;
      if (styleName === 'Terminal') {
        stage.innerHTML = `
          <div style="background:#08080c;width:100%;height:100%;padding:24px 20px;font-family:var(--font-mono);font-size:12px;color:#a0a0a8;display:flex;flex-direction:column;justify-content:center;">
            <div style="color:#5a5a60;margin-bottom:6px;">// synched lyrics stream</div>
            <div style="color:#F5F5F7;">$ aftertone --lyrics-stream</div>
            <div style="color:#22c55e;margin-top:8px;">[01:24.35] under the low sun <span style="display:inline-block;width:7px;height:14px;background:#EF4444;vertical-align:middle;animation:pulse 1s infinite;"></span></div>
          </div>`;
      } else if (styleName === 'Big Words') {
        stage.innerHTML = `
          <div style="background:linear-gradient(180deg,#0b0b10,#111113);width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;">
            <div style="font-size:11px;color:#5a5a60;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;">Kinetic LRC</div>
            <div style="font-size:32px;font-weight:800;letter-spacing:-0.03em;color:#F5F5F7;line-height:1.1;text-shadow:0 0 30px rgba(255,176,103,0.3);">LOW SUN</div>
            <div style="font-size:13px;color:#A1A1A6;margin-top:8px;">Trailing motion trail sync</div>
          </div>`;
      } else if (styleName === 'Stars') {
        stage.innerHTML = `
          <svg width="100%" height="100%" viewBox="0 0 260 220" preserveAspectRatio="xMidYMid slice">
            <rect width="260" height="220" fill="#08080f"/>
            <circle cx="50" cy="110" r="3" fill="#60A5FA"/>
            <circle cx="130" cy="80" r="5" fill="#fff" filter="drop-shadow(0 0 6px #60A5FA)"/>
            <circle cx="210" cy="120" r="3" fill="#60A5FA"/>
            <line x1="50" y1="110" x2="130" y2="80" stroke="rgba(96,165,250,0.4)" stroke-width="1.5" stroke-dasharray="3 3"/>
            <line x1="130" y1="80" x2="210" y2="120" stroke="rgba(96,165,250,0.4)" stroke-width="1.5" stroke-dasharray="3 3"/>
            <text x="130" y="60" fill="#fff" font-family="var(--font-sans)" font-size="12" font-weight="600" text-anchor="middle">Under the low sun</text>
            <text x="50" y="130" fill="rgba(255,255,255,0.4)" font-family="var(--font-sans)" font-size="10" text-anchor="middle">Time</text>
            <text x="210" y="140" fill="rgba(255,255,255,0.4)" font-family="var(--font-sans)" font-size="10" text-anchor="middle">Golden</text>
          </svg>`;
      } else if (styleName === 'Lens') {
        stage.innerHTML = `
          <div style="background:#0c0c12;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
            <div style="font-size:12px;color:rgba(255,255,255,0.3);filter:blur(2px);">Time moves slow in the valley</div>
            <div style="font-size:18px;font-weight:700;color:#F5F5F7;filter:none;padding:6px 14px;background:rgba(255,255,255,0.06);border-radius:8px;">Under the low sun</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.3);filter:blur(2px);">Fields of gold stretch far</div>
          </div>`;
      } else {
        // Lines
        stage.innerHTML = `
          <svg width="100%" height="100%" viewBox="0 0 260 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="lyricsGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#0b0b10" />
                <stop offset="100%" stop-color="#111113" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="260" height="220" fill="url(#lyricsGrad2)" />
            <text x="20" y="56" fill="#ffffff" font-family="var(--font-sans)" font-size="13" font-weight="600">Synced via LRCLIB</text>
            <text x="20" y="96" fill="#ffffff" font-family="var(--font-mono)" font-size="15" style="filter:drop-shadow(0 0 6px #FF5F8F);">Low Sun</text>
            <text x="100" y="96" fill="rgba(255,255,255,0.3)" font-family="var(--font-mono)" font-size="15">— Fields of gold</text>
            <text x="20" y="128" fill="#5a5a60" font-family="var(--font-sans)" font-size="11">Lines · Big Words · Lens · Stars · Terminal</text>
          </svg>`;
      }
    };

    pills.forEach((p) => {
      p.addEventListener('click', () => apply(p.textContent.trim()));
    });
    apply('Lines');
  }

  /* ---------- Glass Lab: Dark Aurora / Light Studio / Neon switcher ---------- */
  _wireGlassLab() {
    const card = document.getElementById('card-glasslab');
    if (!card) return;
    const stage = card.querySelector('.glasslab-stage');
    const pills = card.querySelectorAll('.bento-controls .bento-pill');
    const themes = {
      'dark aurora': { bg: '#0b0b10', orb1: '#FFB067', orb2: '#9A6BFF', glassBg: 'rgba(255,255,255,0.18)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.7)', label: 'Dark Aurora' },
      'light studio': { bg: '#f5f5f7', orb1: '#38BDF8', orb2: '#818CF8', glassBg: 'rgba(255,255,255,0.65)', textColor: '#111113', subColor: '#5a5a60', label: 'Light Studio' },
      'neon': { bg: '#040714', orb1: '#06B6D4', orb2: '#EC4899', glassBg: 'rgba(6,182,212,0.15)', textColor: '#ffffff', subColor: 'rgba(255,255,255,0.7)', label: 'Neon' },
    };

    const apply = (themeKey) => {
      const t = themes[themeKey] || themes['dark aurora'];
      pills.forEach((p) => p.setAttribute('aria-pressed', p.textContent.trim().toLowerCase() === themeKey));
      if (!stage) return;
      stage.innerHTML = `
        <svg width="100%" height="100%" viewBox="0 0 220 220" preserveAspectRatio="xMidYMid slice">
          <rect width="220" height="220" fill="${t.bg}"/>
          <circle cx="60" cy="60" r="45" fill="${t.orb1}" opacity="0.45" filter="drop-shadow(0 0 20px ${t.orb1})"/>
          <circle cx="160" cy="160" r="45" fill="${t.orb2}" opacity="0.45" filter="drop-shadow(0 0 20px ${t.orb2})"/>
          <rect x="45" y="75" width="130" height="80" rx="14" fill="${t.glassBg}" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" style="backdrop-filter:blur(12px);"/>
          <text x="110" y="112" fill="${t.textColor}" font-family="var(--font-sans)" font-size="13" font-weight="600" text-anchor="middle">Glass Lab</text>
          <text x="110" y="130" fill="${t.subColor}" font-family="var(--font-sans)" font-size="10" text-anchor="middle">${t.label}</text>
        </svg>`;
    };

    pills.forEach((p) => {
      p.addEventListener('click', () => apply(p.textContent.trim().toLowerCase()));
    });
    apply('dark aurora');
  }

  /* ---------- Edge: Volume & Brightness sliders + Hello badge ---------- */
  _wireEdge() {
    const card = document.getElementById('card-edge');
    if (!card) return;
    const vol = card.querySelector('[data-edge="volume"]');
    const bri = card.querySelector('[data-edge="brightness"]');
    const volVal = card.querySelector('[data-edge-val="volume"]');
    const briVal = card.querySelector('[data-edge-val="brightness"]');
    const hello = card.querySelector('[data-edge-hello]');

    const update = (slider, valEl) => {
      const pct = Math.round(((slider.value - slider.min) / (slider.max - slider.min)) * 100);
      valEl.textContent = `${pct}%`;
      slider.style.background = `linear-gradient(to right, var(--accent-blue) ${pct}%, var(--border-subtle) ${pct}%)`;
    };

    if (vol && volVal) {
      vol.addEventListener('input', () => update(vol, volVal));
      update(vol, volVal);
    }
    if (bri && briVal) {
      bri.addEventListener('input', () => update(bri, briVal));
      update(bri, briVal);
    }

    if (hello) {
      let helloOn = true;
      hello.addEventListener('click', () => {
        helloOn = !helloOn;
        hello.setAttribute('data-active', helloOn);
        hello.textContent = helloOn ? 'Hello, Neev' : 'Hello — off';
      });
    }
  }

  /* ---------- Diary: heart favourites ---------- */
  _wireDiary() {
    const card = document.getElementById('card-diary');
    if (!card) return;
    const hearts = card.querySelectorAll('[data-diary-heart]');
    hearts.forEach((heart) => {
      let favourited = false;
      heart.addEventListener('click', () => {
        favourited = !favourited;
        heart.setAttribute('data-favourite', favourited);
        heart.textContent = favourited ? '♥' : '☆';
      });
    });
  }

  /* ---------- Offscreen video: IntersectionObserver ---------- */
  _wireVideoObserver() {
    const videos = document.querySelectorAll('[data-bento-video]');
    if (!videos.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    videos.forEach((v) => io.observe(v));
  }

  destroy() {
    // No persistent observers to tear down beyond IntersectionObserver GC
  }
}
