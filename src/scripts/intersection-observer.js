// Aftertone v2.7.0 — IntersectionObserver: pause offscreen video/animations + scroll-reveal
export function initIntersectionObservers() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.scroll-reveal').forEach((el) => {
      el.classList.add('revealed');
    });
    return;
  }

  // 1. Offscreen media & animation pause/resume
  const mediaOpts = { root: null, rootMargin: '100px 0px', threshold: 0 };
  const mediaIo = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target;
      if (el.tagName === 'VIDEO') {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
        return;
      }
      if (entry.isIntersecting) {
        el.style.animationPlayState = 'running';
      } else {
        el.style.animationPlayState = 'paused';
      }
    });
  }, mediaOpts);

  document.querySelectorAll('video').forEach((v) => mediaIo.observe(v));
  document.querySelectorAll('.bento-media svg, .bento-media video').forEach((el) => mediaIo.observe(el));

  // 2. Scroll-reveal on editorial sections and Bento cards
  const revealOpts = { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.1 };
  const revealIo = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealIo.unobserve(entry.target);
      }
    });
  }, revealOpts);

  // Mark targets with .scroll-reveal class and observe
  const targets = document.querySelectorAll(
    '.editorial-hero-section, .know-card, .bento-card, .feature-col, .privacy-card, .faq-item, .close-card, .michael-widget'
  );
  targets.forEach((el) => {
    el.classList.add('scroll-reveal');
    revealIo.observe(el);
  });
}

// Auto-run if loaded directly or on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initIntersectionObservers);
} else {
  initIntersectionObservers();
}
