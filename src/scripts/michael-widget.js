// Aftertone v2.7.0 — Michael Interactive Keycap Widget ("Hear every key.")
// Mounts inside #michael-slot. Web Audio API synthesised key sounds, WPM counter,
// and a 3D CSS keycap mascot that reacts to typing.
(() => {
  const SLOT_ID = 'michael-slot';
  const WINDOW_MS = 5000; // rolling 5-second WPM window
  const DECAY_MS = 3000;  // decay to 0 after 3s of inactivity
  const WPM_EXCITED = 60; // above this: rosy cheeks / excited face

  // ---------- Web Audio synthesis ----------
  let audioCtx;
  const ensureCtx = () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  };

  const playTone = ({ freq, type = 'square', gain = 0.08, duration = 0.06, detune = 0 }) => {
    const ctx = ensureCtx();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    osc.detune.setValueAtTime(detune, t);
    gainNode.gain.setValueAtTime(gain, t);
    gainNode.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration);
  };

  const noiseBuffer = (() => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const len = ctx.sampleRate * 0.05;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  })();

  const playClick = ({ mode, key }) => {
    if (mode === 'Off') return;
    const ctx = ensureCtx();
    const t = ctx.currentTime;
    const pitchJitter = 1 + (Math.random() * 0.12 - 0.06); // 0.94..1.06

    // Special keys: deeper / crisper
    const isSpace = key === ' ';
    const isBS = key === 'Backspace';
    const isEnter = key === 'Enter';

    if (mode === 'Office') {
      // Crisp tactile mechanical switch: short filtered noise click + soft low thock
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const nf = ctx.createBiquadFilter();
      nf.type = 'highpass';
      nf.frequency.setValueAtTime(900 * pitchJitter, t);
      noise.connect(nf);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.12, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      nf.connect(ng);
      ng.connect(ctx.destination);
      noise.start(t);
      noise.stop(t + 0.05);

      const thock = ctx.createOscillator();
      const tg = ctx.createGain();
      thock.type = 'sine';
      thock.frequency.setValueAtTime((isSpace ? 70 : 110) * pitchJitter, t);
      tg.gain.setValueAtTime(0.05, t);
      tg.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      thock.connect(tg);
      tg.connect(ctx.destination);
      thock.start(t);
      thock.stop(t + 0.12);
    } else if (mode === 'Retro') {
      // Loud IBM Model M clack with metallic ring
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const nf = ctx.createBiquadFilter();
      nf.type = 'bandpass';
      nf.frequency.setValueAtTime(1800 * pitchJitter, t);
      nf.Q.setValueAtTime(2, t);
      noise.connect(nf);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(isSpace ? 0.25 : 0.18, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      nf.connect(ng);
      ng.connect(ctx.destination);
      noise.start(t);
      noise.stop(t + 0.08);

      const ring = ctx.createOscillator();
      const rg = ctx.createGain();
      ring.type = 'sine';
      ring.frequency.setValueAtTime((isSpace ? 400 : 800) * pitchJitter, t);
      rg.gain.setValueAtTime(0.06, t);
      rg.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      ring.connect(rg);
      rg.connect(ctx.destination);
      ring.start(t);
      ring.stop(t + 0.3);
    }
  };

  // ---------- WPM state ----------
  let chars = 0;
  let windowStart = performance.now();
  let lastKeyTime = performance.now();
  let decayTimer = null;
  let wpm = 0;

  const resetWindow = () => {
    chars = 0;
    windowStart = performance.now();
  };

  const scheduleDecay = () => {
    if (decayTimer) clearTimeout(decayTimer);
    decayTimer = setTimeout(() => {
      chars = 0;
      windowStart = performance.now();
      updateWpmDisplay();
    }, DECAY_MS);
  };

  const addChar = () => {
    const now = performance.now();
    if (now - windowStart >= WINDOW_MS) resetWindow();
    chars++;
    lastKeyTime = now;
    updateWpmDisplay();
    scheduleDecay();
  };

  const updateWpmDisplay = () => {
    const now = performance.now();
    const elapsedMinutes = Math.max((now - windowStart) / 1000 / 60, 0.001);
    const raw = (chars / 5) / elapsedMinutes;
    // Smooth towards raw
    wpm = wpm === 0 ? raw : wpm * 0.7 + raw * 0.3;
    const wpmEl = document.getElementById('michael-wpm');
    if (wpmEl) wpmEl.textContent = Math.round(wpm);
    const face = document.getElementById('michael-face');
    if (face) {
      if (wpm > WPM_EXCITED) face.classList.add('excited');
      else face.classList.remove('excited');
    }
  };

  // ---------- Mount widget ----------
  const mount = () => {
    const slot = document.getElementById(SLOT_ID);
    if (!slot) return;
    slot.innerHTML = '';

    const container = document.createElement('div');
    container.className = 'michael-card';
    container.setAttribute('role', 'region');
    container.setAttribute('aria-label', 'Hear every key — Michael keycap typing widget');

    container.innerHTML = `
      <div class="michael-inner">
        <div class="michael-copy">
          <h2 class="michael-hed">Hear every key.</h2>
          <p class="michael-sub">Click the box and type: each key sounds like a real keyboard, and Michael, a little keycap, counts how fast you type. Change the sound any time.</p>
        </div>
        <div class="michael-stage">
          <div class="michael-keycap" role="button" aria-label="Michael the keycap mascot" tabindex="0">
            <div class="michael-top"></div>
            <div class="michael-front"></div>
            <div class="michael-face" id="michael-face">
              <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
                <defs>
                  <radialGradient id="michaelCheek" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#ff5f8f" stop-opacity="0.55" />
                    <stop offset="100%" stop-color="#ff5f8f" stop-opacity="0" />
                  </radialGradient>
                </defs>
                <!-- eyes -->
                <circle cx="34" cy="46" r="5" fill="#111113" id="michael-eye-l" />
                <circle cx="62" cy="46" r="5" fill="#111113" id="michael-eye-r" />
                <rect x="30" y="58" width="36" height="6" rx="3" fill="#111113" id="michael-mouth" />
                <!-- rosy cheeks (excited) -->
                <circle cx="22" cy="56" r="10" fill="url(#michaelCheek)" opacity="0" id="michael-cheek-l" />
                <circle cx="74" cy="56" r="10" fill="url(#michaelCheek)" opacity="0" id="michael-cheek-r" />
              </svg>
            </div>
          </div>
          <div class="michael-controls">
            <div class="michael-wpm">
              <div class="michael-wpm-value" id="michael-wpm">0</div>
              <div class="michael-wpm-label">words a minute</div>
            </div>
            <div class="michael-sound">
              <span class="michael-sound-label">Sound:</span>
              <div class="michael-segmented">
                <button type="button" class="michael-seg seg-active" data-sound="Office">Office</button>
                <button type="button" class="michael-seg" data-sound="Retro">Retro</button>
                <button type="button" class="michael-seg" data-sound="Off">Off</button>
              </div>
            </div>
          </div>
          <div class="michael-input-wrap">
            <input type="text" class="michael-input" id="michael-input" placeholder="Type here to hear the keys" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" />
          </div>
        </div>
      </div>
    `;

    // Fix the SVG mouth rect (h typo)
    const mouth = container.querySelector('#michael-mouth');
    if (mouth) mouth.setAttribute('height', '6');

    const input = container.querySelector('#michael-input');
    let activeSeg = container.querySelector('.seg-active');

    const setSound = (label) => {
      activeSeg.classList.remove('seg-active');
      activeSeg = container.querySelector(`[data-sound="${label}"]`);
      if (activeSeg) activeSeg.classList.add('seg-active');
    };

    container.querySelectorAll('.michael-seg').forEach((b) => {
      b.addEventListener('click', () => setSound(b.dataset.sound));
    });

    const depress = () => {
      const kc = container.querySelector('.michael-keycap');
      if (!kc) return;
      kc.classList.add('depressed');
      setTimeout(() => kc.classList.remove('depressed'), 120);
      // happy squint on keydown
      const eyes = container.querySelectorAll('#michael-eye-l, #michael-eye-r');
      eyes.forEach((e) => e.setAttribute('ry', '1'));
      setTimeout(() => eyes.forEach((e) => e.setAttribute('ry', '5')), 120);
    };

    const startBlink = () => {
      setInterval(() => {
        const eyes = container.querySelectorAll('#michael-eye-l, #michael-eye-r');
        eyes.forEach((e) => e.setAttribute('ry', '0.5'));
        setTimeout(() => eyes.forEach((e) => e.setAttribute('ry', '5')), 120);
      }, 4000 + Math.random() * 2000);
    };

    input.addEventListener('focus', () => {
      input.select ? input.select() : null;
    });

    input.addEventListener('input', (e) => {
      const val = input.value || '';
      // Count only new chars since last input (approx by length delta handled via key events instead)
    });

    input.addEventListener('keydown', (e) => {
      depress();
      const key = e.key;
      if (key.length === 1) {
        addChar();
        playClick({ mode: activeSeg.dataset.sound, key });
      } else if (key === 'Backspace' || key === 'Enter' || key === ' ') {
        addChar();
        playClick({ mode: activeSeg.dataset.sound, key });
        if (key === ' ') input.value += ' ';
        else if (key === 'Backspace') input.value = input.value.slice(0, -1);
        else if (key === 'Enter') input.value += '\n';
        e.preventDefault();
      }
    });

    // Blink loop
    startBlink();

    slot.appendChild(container);
    // Focus input on click anywhere in card
    container.addEventListener('click', (e) => {
      if (e.target.closest('.michael-seg')) return;
      input.focus({ preventScroll: true });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  // Expose for manual remount
  window.michaelMount = mount;
})();
