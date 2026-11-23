// Aftertone v2.7.0 — boots the 3D Sky scene and wires UI

// Hard failsafe timeout: Guarantee preloader vanishes within 1200ms unconditionally
if (typeof window.__dismissPreloader === 'function') {
  setTimeout(window.__dismissPreloader, 1200);
} else {
  window.__dismissPreloader = function () {
    const preloader = document.getElementById('preloader');
    if (preloader && !preloader.__dismissed) {
      preloader.__dismissed = true;
      preloader.classList.add('dismissed');
      preloader.style.display = 'none';
      preloader.style.pointerEvents = 'none';
      if (preloader.parentNode) preloader.remove();
    }
  };
  setTimeout(window.__dismissPreloader, 1200);
}

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
if (!window.location.hash) {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

import { SkyScene } from './scripts/sky-scene.js';
import { HeroScrub } from './scripts/hero-scrub.js';
import { BentoDemos } from './scripts/bento-demos.js';
import { mountGlass } from './scripts/mount-glass.jsx';
import { WINDOWS } from './scripts/windows-data.js';
import './scripts/michael-widget.js';
import './scripts/accordion.js';
import './scripts/modals.js';
import './scripts/intersection-observer.js';

let scene, scrub, bento;
try {
  scene = new SkyScene();
} catch (e) {
  console.warn('[main] SkyScene init:', e);
}
try {
  const scrubEl = document.getElementById('laptop-scrub-canvas');
  scrub = scrubEl ? new HeroScrub() : null;
} catch (e) {
  console.warn('[main] HeroScrub init:', e);
}
try {
  bento = new BentoDemos();
} catch (e) {
  console.warn('[main] BentoDemos init:', e);
}
try {
  mountGlass();
} catch (e) {
  console.warn('[main] mountGlass init:', e);
}
try {
  if (typeof window.michaelMount === 'function') {
    window.michaelMount();
  }
} catch (e) {
  console.warn('[main] michaelMount init:', e);
}

// Sky Chapter HUD wiring
let currentChapterIndex = 0;
window.updateSkyHUD = (index) => {
  if (index === currentChapterIndex) return;
  currentChapterIndex = index;
  const w = WINDOWS[index];
  if (!w) return;
  const currentPill = document.getElementById('hud-current');
  const indexEl = currentPill?.querySelector('.hud-index');
  const titleEl = currentPill?.querySelector('.hud-title');
  if (indexEl) indexEl.textContent = w.index;
  if (titleEl) titleEl.textContent = w.title;
};

function scrollToChapter(index) {
  const track = document.getElementById('sky-track');
  if (!track) return;
  const max = track.offsetHeight - window.innerHeight;
  const targetP = 0.03 + (index / 11) * 0.93;
  window.scrollTo({ top: targetP * max, behavior: 'smooth' });
}

const hudCurrent = document.getElementById('hud-current');
if (hudCurrent && scene) {
  hudCurrent.addEventListener('click', (e) => {
    e.preventDefault();
    scene.lightbox.open(currentChapterIndex, WINDOWS);
  });
}

document.getElementById('hud-prev')?.addEventListener('click', (e) => {
  e.preventDefault();
  if (currentChapterIndex > 0) {
    scrollToChapter(currentChapterIndex - 1);
  }
});

document.getElementById('hud-next')?.addEventListener('click', (e) => {
  e.preventDefault();
  if (currentChapterIndex < WINDOWS.length - 1) {
    scrollToChapter(currentChapterIndex + 1);
  }
});

// Fade out preloader once the sky is ready
const hidePreloader = () => {
  if (typeof window.__dismissPreloader === 'function') {
    window.__dismissPreloader();
  }
  if (scrub) scrub.start();
};

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  setTimeout(hidePreloader, 300);
} else {
  document.addEventListener('DOMContentLoaded', () => setTimeout(hidePreloader, 300));
  window.addEventListener('load', hidePreloader);
}

// Wire all Buy / Purchase buttons to the Purchase Modal
document.addEventListener('click', (e) => {
  const target = e.target.closest(
    '.btn-buy, [data-open-purchase], button[data-open-purchase]'
  );
  if (target) {
    e.preventDefault();
    if (typeof window.openPurchaseModal === 'function') {
      window.openPurchaseModal();
    }
  }
});

// Section jump pills (Island, Clock, Desktop, Lyrics)
document.querySelectorAll('[data-section]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const section = btn.getAttribute('data-section');
    const target = document.getElementById(`card-${section}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});

window.addEventListener('beforeunload', () => {
  scene.dispose();
  if (scrub) scrub.destroy();
  bento.destroy();
});

// Live clock for Clock Player bento card
function updateClock() {
  const now = new Date();
  const timeEl = document.getElementById('clockTime');
  const dateEl = document.getElementById('clockDate');
  if (timeEl) {
    timeEl.textContent = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
  }
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' }).replace(/\//g, '·');
  }
}
setInterval(updateClock, 1000);
updateClock();
