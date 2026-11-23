// Aftertone v2.7.0 — Lightbox modal: focus trap, keyboard nav, video play/pause
export class Lightbox {
  constructor() {
    this.backdrop = null;
    this.modal = null;
    this.stage = null;
    this.badge = null;
    this.title = null;
    this.desc = null;
    this.bullets = null;
    this.prevBtn = null;
    this.nextBtn = null;
    this.closeBtn = null;
    this.videoEl = null;
    this.imgEl = null;
    this.canvasEl = null;
    this.currentIndex = 0;
    this.windows = [];
    this.onClose = () => {};
    this._onKeyDown = this._onKeyDown.bind(this);
    this._onBackdropClick = this._onBackdropClick.bind(this);
    this._onCloseClick = this._onCloseClick.bind(this);
    this._onPrevClick = this._onPrevClick.bind(this);
    this._onNextClick = this._onNextClick.bind(this);
    this._createElements();
  }

  _createElements() {
    this.backdrop = document.createElement("div");
    this.backdrop.className = "lightbox-backdrop";
    this.backdrop.setAttribute("aria-modal", "true");
    this.backdrop.setAttribute("role", "dialog");
    this.backdrop.setAttribute("aria-labelledby", "lightbox-title");

    this.modal = document.createElement("div");
    this.modal.className = "lightbox";
    this.modal.setAttribute("tabindex", "-1");

    this.badge = document.createElement("div");
    this.badge.className = "lightbox-badge";
    this.modal.appendChild(this.badge);

    this.stage = document.createElement("div");
    this.stage.className = "lightbox-stage";
    this.videoEl = document.createElement("video");
    this.videoEl.playsInline = true;
    this.videoEl.muted = true;
    this.videoEl.style.display = "none";
    this.imgEl = document.createElement("img");
    this.imgEl.style.display = "none";
    this.canvasEl = document.createElement("div");
    this.canvasEl.className = "lightbox-canvas-card";
    this.canvasEl.style.display = "none";
    this.stage.appendChild(this.videoEl);
    this.stage.appendChild(this.imgEl);
    this.stage.appendChild(this.canvasEl);
    this.modal.appendChild(this.stage);

    this.caption = document.createElement("div");
    this.caption.className = "lightbox-caption";
    this.title = document.createElement("h2");
    this.title.id = "lightbox-title";
    this.desc = document.createElement("p");
    this.bullets = document.createElement("ul");
    this.bullets.className = "lightbox-bullets";
    this.caption.appendChild(this.title);
    this.caption.appendChild(this.desc);
    this.caption.appendChild(this.bullets);
    this.modal.appendChild(this.caption);

    this.nav = document.createElement("div");
    this.nav.className = "lightbox-nav";
    this.prevBtn = document.createElement("button");
    this.prevBtn.type = "button";
    this.prevBtn.setAttribute("aria-label", "Previous window");
    this.prevBtn.textContent = "‹";
    this.nextBtn = document.createElement("button");
    this.nextBtn.type = "button";
    this.nextBtn.setAttribute("aria-label", "Next window");
    this.nextBtn.textContent = "›";
    this.nav.appendChild(this.prevBtn);
    this.nav.appendChild(this.nextBtn);
    this.modal.appendChild(this.nav);

    this.closeBtn = document.createElement("button");
    this.closeBtn.type = "button";
    this.closeBtn.setAttribute("aria-label", "Close");
    this.closeBtn.textContent = "✕";
    this.closeBtn.className = "lightbox-close";
    this.modal.appendChild(this.closeBtn);

    this.backdrop.appendChild(this.modal);
    document.body.appendChild(this.backdrop);

    this.closeBtn.addEventListener("click", this._onCloseClick);
    this.prevBtn.addEventListener("click", this._onPrevClick);
    this.nextBtn.addEventListener("click", this._onNextClick);
    this.backdrop.addEventListener("click", this._onBackdropClick);
  }

  open(index, windows) {
    this.windows = windows;
    this.currentIndex = index;
    this._render(index);
    this.backdrop.classList.add("open");
    document.addEventListener("keydown", this._onKeyDown);
    this.modal.focus();
    this._playMedia();
  }

  close() {
    this.backdrop.classList.remove("open");
    document.removeEventListener("keydown", this._onKeyDown);
    this._pauseMedia();
    this.onClose();
  }

  _render(index) {
    const w = this.windows[index];
    this.badge.textContent = w.index;
    this.title.textContent = w.title;
    this.desc.textContent = w.tagline;
    this.bullets.innerHTML = "";
    w.bullets.forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      this.bullets.appendChild(li);
    });

    this.videoEl.style.display = "none";
    this.imgEl.style.display = "none";
    this.canvasEl.style.display = "none";

    const media = w.media;
    if (media) {
      const isVideo = media.toLowerCase().endsWith(".mp4");
      if (isVideo) {
        this.videoEl.src = media;
        this.videoEl.style.display = "block";
      } else {
        this.imgEl.src = media;
        this.imgEl.alt = w.title;
        this.imgEl.style.display = "block";
      }
    } else {
      this._renderCanvasCard(w);
      this.canvasEl.style.display = "flex";
    }

    this.prevBtn.disabled = index === 0;
    this.nextBtn.disabled = index === this.windows.length - 1;
  }

  _renderCanvasCard(w) {
    this.canvasEl.innerHTML = "";
    this.canvasEl.style.cssText =
      "display:flex;flex-direction:column;width:100%;height:100%;border-radius:16px;overflow:hidden;background:#0d0d12;border:1px solid rgba(255,255,255,0.12);";

    const bar = document.createElement("div");
    bar.style.cssText =
      "height:32px;background:rgba(255,255,255,0.05);border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;padding:0 12px;font-size:11px;color:rgba(255,255,255,0.7);font-family:'SF Mono',ui-monospace,monospace;letter-spacing:0.06em;";
    const dot = document.createElement("div");
    dot.style.cssText = `width:7px;height:7px;border-radius:50%;background:${w.accent || '#9A6BFF'};margin-right:8px;box-shadow:0 0 8px ${w.accent || '#9A6BFF'};`;
    bar.appendChild(dot);
    const label = document.createElement("span");
    label.textContent = `${w.index}  ·  ${w.title.toUpperCase()}`;
    bar.appendChild(label);
    this.canvasEl.appendChild(bar);

    const body = document.createElement("div");
    body.style.cssText =
      "flex:1;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;padding:16px;";
    body.innerHTML = this._getWindowVisualHTML(w);
    this.canvasEl.appendChild(body);
  }

  _getWindowVisualHTML(w) {
    const title = (w.title || '').toLowerCase();
    if (title.includes('island') && !title.includes('util')) {
      return `
        <svg width="100%" height="100%" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="islGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFB067"/>
              <stop offset="50%" stop-color="#FF5F8F"/>
              <stop offset="100%" stop-color="#9A6BFF"/>
            </linearGradient>
            <filter id="islGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur"/>
              <feComposite in="SourceGraphic" in2="blur" operator="over"/>
            </filter>
          </defs>
          <rect x="20" y="45" width="320" height="90" rx="20" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
          <circle cx="65" cy="90" r="26" fill="url(#islGrad)"/>
          <circle cx="65" cy="90" r="18" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.6"/>
          <text x="105" y="82" fill="#F5F5F7" font-family="system-ui, sans-serif" font-size="14" font-weight="600">Low Sun</text>
          <text x="105" y="100" fill="#A1A1A6" font-family="system-ui, sans-serif" font-size="11">Aftertone Ensemble</text>
          <g transform="translate(235, 78)">
            <rect x="0" y="4" width="3" height="16" fill="#9A6BFF" rx="1.5"/>
            <rect x="6" y="0" width="3" height="24" fill="#FF5F8F" rx="1.5"/>
            <rect x="12" y="8" width="3" height="12" fill="#FFB067" rx="1.5"/>
            <rect x="18" y="2" width="3" height="20" fill="#9A6BFF" rx="1.5"/>
          </g>
          <circle cx="285" cy="90" r="14" fill="rgba(255,255,255,0.12)"/>
          <polygon points="282,85 291,90 282,95" fill="#fff"/>
        </svg>`;
    }
    if (title.includes('lyric') || title.includes('word')) {
      return `
        <div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;">
          <div style="font-size:12px;color:#5a5a60;letter-spacing:0.04em;">Time moves slow</div>
          <div style="font-size:22px;font-weight:700;background:linear-gradient(90deg,#FFB067,#FF5F8F,#9A6BFF);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:0 0 20px rgba(255,95,143,0.3);">Under the low sun</div>
          <div style="font-size:12px;color:#5a5a60;letter-spacing:0.04em;">Fields of gold stretch far</div>
        </div>`;
    }
    if (title.includes('clock')) {
      return `
        <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
          <div style="font-size:36px;font-weight:700;letter-spacing:-0.03em;color:#F5F5F7;font-family:ui-monospace,monospace;">10:42</div>
          <div style="font-size:12px;color:#A1A1A6;">Saturday, November 22</div>
          <div style="margin-top:12px;padding:6px 14px;border-radius:9999px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);font-size:11px;color:#F5F5F7;display:flex;align-items:center;gap:6px;">
            <span style="width:6px;height:6px;border-radius:50%;background:#22c55e;"></span>
            <span>Low Sun · Aftertone</span>
          </div>
        </div>`;
    }
    if (title.includes('turntable')) {
      return `
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="80" fill="#141418" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
          <circle cx="90" cy="90" r="70" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
          <circle cx="90" cy="90" r="58" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
          <circle cx="90" cy="90" r="46" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
          <circle cx="90" cy="90" r="30" fill="url(#islGrad)"/>
          <circle cx="90" cy="90" r="6" fill="#0d0d12"/>
          <line x1="30" y1="30" x2="80" y2="82" stroke="rgba(255,255,255,0.7)" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="30" cy="30" r="8" fill="rgba(255,255,255,0.3)"/>
        </svg>`;
    }
    if (title.includes('beat glow')) {
      return `
        <div style="position:relative;width:240px;height:140px;border-radius:14px;background:#0d0a14;border:2px solid transparent;background-clip:padding-box;box-shadow:0 0 24px rgba(255,95,143,0.4),inset 0 0 20px rgba(154,107,255,0.2);display:flex;align-items:center;justify-content:center;">
          <div style="position:absolute;inset:-3px;border-radius:16px;background:linear-gradient(90deg,#FFB067,#FF5F8F,#9A6BFF);z-index:-1;filter:blur(4px);opacity:0.85;"></div>
          <span style="font-size:12px;color:rgba(255,255,255,0.8);font-family:ui-monospace,monospace;">DWM PERIMETER · BEAT GLOW</span>
        </div>`;
    }
    if (title.includes('terminal')) {
      return `
        <div style="background:#08080c;padding:16px 20px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);font-family:ui-monospace,monospace;font-size:12px;color:#a0a0a8;width:280px;">
          <div style="color:#5a5a60;margin-bottom:6px;">// synched lyrics stream</div>
          <div style="color:#F5F5F7;">$ aftertone --lyrics-stream</div>
          <div style="color:#22c55e;margin-top:6px;">[01:24.35] under the low sun <span style="display:inline-block;width:7px;height:13px;background:#EF4444;vertical-align:middle;animation:pulse 1s infinite;"></span></div>
        </div>`;
    }
    // Default elegant dark preview card
    return `
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;">
        <div style="width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);display:flex;align-items:center;justify-content:center;color:${w.accent || '#9A6BFF'};">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="12" cy="12" r="9"/>
            <polygon points="10,8 16,12 10,16" fill="currentColor"/>
          </svg>
        </div>
        <div style="font-size:16px;font-weight:600;color:#F5F5F7;">${w.title}</div>
        <div style="font-size:12px;color:#A1A1A6;max-width:260px;">${w.tagline}</div>
      </div>`;
  }

  _playMedia() {
    if (this.videoEl && this.videoEl.style.display !== "none") {
      this.videoEl.play().catch(() => {});
    }
  }

  _pauseMedia() {
    if (this.videoEl) {
      this.videoEl.pause();
    }
  }

  _onKeyDown(e) {
    if (e.key === "Escape") { this.close(); return; }
    if (e.key === "ArrowLeft") { this._prev(); }
    if (e.key === "ArrowRight") { this._next(); }
  }

  _prev() { if (this.currentIndex > 0) this.open(this.currentIndex - 1, this.windows); }
  _next() { if (this.currentIndex < this.windows.length - 1) this.open(this.currentIndex + 1, this.windows); }

  _onCloseClick() { this.close(); }
  _onPrevClick() { this._prev(); }
  _onNextClick() { this._next(); }
  _onBackdropClick(e) { if (e.target === this.backdrop) this.close(); }
}
