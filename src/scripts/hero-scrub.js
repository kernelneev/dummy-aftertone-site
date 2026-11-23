// Aftertone v2.7.0 — Hero frame scrub: paints frame_0001.webp immediately via
// createImageBitmap, decodes all 358 frames in batches of 10 (every 4th first,
// then fills remaining), scrubs 0..357 via exact sticky progress math, dirty-flag
// draw, auto-pauses RAF when idle. Zero main-thread decode stutter.
import { HERO_FRAME_COUNT } from './site-config.js';

const FRAME_DIR = '/assets/frames';
const FRAME_PAD = 4;
const BATCH_SIZE = 10;
const EVERY_NTH = 4;
const LERP = 0.12;
const IDLE_THRESHOLD = 0.0005;
const MAX_DPR = 1.5;

export class HeroScrub {
  constructor({
    canvasId = 'laptop-scrub-canvas',
    trackId = 'sky-track',
    onFrameChange,
  } = {}) {
    this.canvas = null;
    this.ctx = null;
    this.dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    this.trackElement = null;
    this.targetProgress = 0;
    this.currentProgress = 0;
    this.targetFrame = 0;
    this.currentFrame = 0;
    this.lastDrawnFrame = -1;
    this.dirty = false;
    this.rafId = null;
    this.frameBitmaps = new Map(); // index -> ImageBitmap
    this.activeBitmap = null;
    this.decoded = new Set();
    this.decoding = new Set();
    this.idle = true;
    this.onFrameChange = onFrameChange || (() => {});
    this._init(canvasId, trackId);
  }

  _init(canvasId, trackId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      console.error(`[hero-scrub] #${canvasId} not found in DOM`);
      return;
    }
    this.ctx = this.canvas.getContext('2d', { alpha: false });
    this.trackElement = document.getElementById(trackId);
    this._resize();
    window.addEventListener('resize', () => this._resize());
    if (this.trackElement) {
      window.addEventListener('scroll', this._onScroll.bind(this), {
        passive: true,
      });
    }

    // Ensure initial state starts strictly at frameIndex 0 and progress 0
    this.currentProgress = 0;
    this.targetProgress = 0;
    this.currentFrame = 0;
    this.targetFrame = 0;
    this.lastDrawnFrame = -1;

    // Decode frame 0 immediately for instant first paint
    this._decodeBitmap(0)
      .then((bm) => {
        if (bm) {
          this.frameBitmaps.set(0, bm);
          this.decoded.add(0);
          this.activeBitmap = bm;
          this.dirty = true;
          const w = this.canvas.width;
          const h = this.canvas.height;
          console.log(`[hero-scrub] frame 1 ready (${w} x ${h})`);
          this.drawFrame(0);
          this.lastDrawnFrame = 0;
        }
      })
      .catch((err) => {
        console.warn('[hero-scrub] frame 0 decode error:', err);
      })
      .finally(() => {
        // Dismiss preloader the instant frame 0 finishes OR errors
        if (typeof window.__dismissPreloader === 'function') {
          window.__dismissPreloader();
        } else {
          const preloader = document.getElementById('preloader');
          if (preloader) {
            preloader.classList.add('dismissed');
            preloader.style.opacity = '0';
            preloader.style.pointerEvents = 'none';
            setTimeout(() => {
              if (preloader.parentNode) preloader.remove();
            }, 450);
          }
        }
        this._startLoop();
      });

    // Decode every 4th frame first for instant scrub coverage, then fill rest
    const everyNth = [];
    const rest = [];
    for (let i = 1; i < HERO_FRAME_COUNT; i++) {
      if (i % EVERY_NTH === 0) everyNth.push(i);
      else rest.push(i);
    }
    this._decodeBatch(everyNth).then(() => this._decodeBatch(rest));
  }

  _resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    this.canvas.width = Math.round(rect.width * this.dpr);
    this.canvas.height = Math.round(rect.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.dirty = true;
  }

  _framePath(index) {
    const padded = String(index + 1).padStart(FRAME_PAD, '0');
    return `${FRAME_DIR}/frame_${padded}.webp`;
  }

  async _decodeBitmap(index) {
    if (this.decoded.has(index) || this.decoding.has(index)) return null;
    this.decoding.add(index);
    try {
      const resp = await fetch(this._framePath(index));
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status} for ${this._framePath(index)}`);
      }
      const blob = await resp.blob();
      const bm = await createImageBitmap(blob);
      this.decoding.delete(index);
      return bm;
    } catch (e) {
      this.decoding.delete(index);
      if (index === 0) {
        console.warn(`[hero-scrub] decode error: ${this._framePath(index)}`, e.message);
      }
      return null;
    }
  }

  async _decodeBatch(indices) {
    for (let i = 0; i < indices.length; i += BATCH_SIZE) {
      const chunk = indices.slice(i, i + BATCH_SIZE);
      const results = await Promise.all(
        chunk.map((idx) => this._decodeBitmap(idx))
      );
      results.forEach((bm, j) => {
        if (bm) {
          const idx = chunk[j];
          this.frameBitmaps.set(idx, bm);
          this.decoded.add(idx);
        }
      });
    }
  }

  _onScroll() {
    if (!this.trackElement) return;
    const max = Math.max(1, this.trackElement.offsetHeight - window.innerHeight);
    const rect = this.trackElement.getBoundingClientRect();
    // Exact sticky progress: 0 at top of track, 1 at bottom
    const p = Math.min(1, Math.max(0, -rect.top / max));
    // Map p 0 -> 1 cleanly to frames 0 -> 357
    this.setProgress(p);

    // Fade out sky hero overlay cleanly as soon as user begins scrubbing (0 -> 0.06)
    const overlay = document.querySelector('.sky-hero-overlay');
    if (overlay) {
      if (p <= 0.002) {
        overlay.style.opacity = '1';
        overlay.style.transform = 'translateY(0)';
        overlay.style.pointerEvents = 'auto';
        overlay.style.visibility = 'visible';
      } else if (p < 0.07) {
        const fade = Math.max(0, 1 - p * 15);
        overlay.style.opacity = String(fade.toFixed(2));
        overlay.style.transform = `translateY(${-p * 80}px)`;
        overlay.style.pointerEvents = fade < 0.2 ? 'none' : 'auto';
        overlay.style.visibility = 'visible';
      } else {
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
        overlay.style.visibility = 'hidden';
      }
    }

    // Sync bottom Chapter HUD (01 / 12 -> 12 / 12)
    const hud = document.getElementById('sky-hud');
    if (hud) {
      if (p > 0.02 && p < 0.98) {
        hud.classList.add('visible');
        const chapterIdx = Math.min(11, Math.max(0, Math.floor(((p - 0.02) / 0.94) * 12)));
        if (typeof window.updateSkyHUD === 'function') {
          window.updateSkyHUD(chapterIdx);
        }
      } else {
        hud.classList.remove('visible');
      }
    }
  }

  setProgress(progress) {
    this.targetProgress = Math.max(0, Math.min(1, progress));
    this.targetFrame = Math.round(
      this.targetProgress * (HERO_FRAME_COUNT - 1)
    );
    this.dirty = true;
    if (this.idle) this._startLoop();
  }

  jumpToFrame(index) {
    this.targetFrame = Math.max(0, Math.min(HERO_FRAME_COUNT - 1, index));
    this.targetProgress = this.targetFrame / (HERO_FRAME_COUNT - 1);
    this.dirty = true;
    if (this.idle) this._startLoop();
  }

  _maybeDraw() {
    if (!this.dirty || !this.activeBitmap) return;
    const frame = Math.round(this.currentProgress * (HERO_FRAME_COUNT - 1));
    if (frame !== this.lastDrawnFrame) {
      const bm = this.frameBitmaps.get(frame);
      if (bm) {
        this.activeBitmap = bm;
        this.drawFrame(frame);
        this.lastDrawnFrame = frame;
      }
    }
    this.dirty = false;
  }

  drawFrame(index) {
    if (!this.canvas || !this.ctx || !this.activeBitmap) return;
    if (index < 0) index = 0;
    if (index >= HERO_FRAME_COUNT) index = HERO_FRAME_COUNT - 1;

    const cssW = this.canvas.width / this.dpr;
    const cssH = this.canvas.height / this.dpr;
    // Cover scaling × 1.06 zoom — fills 100vw × 100vh edge-to-edge, crops watermark
    const aspect =
      this.activeBitmap.width / this.activeBitmap.height;
    const scale =
      Math.max(cssW / this.activeBitmap.width, cssH / this.activeBitmap.height) *
      1.06;
    const drawW = this.activeBitmap.width * scale;
    const drawH = this.activeBitmap.height * scale;
    const x = (cssW - drawW) / 2;
    const y = (cssH - drawH) / 2;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.drawImage(this.activeBitmap, x, y, drawW, drawH);
    // No vignette mask — full-bleed see-through sky

    this.currentFrame = index;
    this.onFrameChange(index, HERO_FRAME_COUNT);
  }

  _startLoop() {
    if (this.rafId) return;
    this.idle = false;
    this._tick();
  }

  _tick() {
    // Damped lerp towards target progress
    const diff = this.targetProgress - this.currentProgress;
    if (Math.abs(diff) > IDLE_THRESHOLD) {
      this.currentProgress += diff * LERP;
      const frame = Math.round(
        this.currentProgress * (HERO_FRAME_COUNT - 1)
      );
      if (frame !== this.currentFrame) {
        this.currentFrame = frame;
        this.dirty = true;
      }
      this._maybeDraw();
      this.rafId = requestAnimationFrame(() => this._tick());
    } else {
      // Snap to target and go idle
      this.currentProgress = this.targetProgress;
      const frame = Math.round(
        this.currentProgress * (HERO_FRAME_COUNT - 1)
      );
      if (frame !== this.currentFrame) {
        this.currentFrame = frame;
        this.dirty = true;
      }
      this._maybeDraw();
      this.idle = true;
      this.rafId = null;
    }
  }

  start() {
    if (!this.rafId) this._startLoop();
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.idle = true;
  }

  destroy() {
    this.stop();
    if (this.canvas && this.ctx) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    window.removeEventListener('scroll', this._onScroll.bind(this));
    window.removeEventListener('resize', this._resize.bind(this));
    this.frameBitmaps.forEach((bm) => bm.close());
    this.frameBitmaps.clear();
  }
}
