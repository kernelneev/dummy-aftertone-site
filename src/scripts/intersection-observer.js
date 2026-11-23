// Aftertone v2.7.0 — IntersectionObserver: pause offscreen video + CSS animations
(() => {
  if (!('IntersectionObserver' in window)) return;

  const opts = { root: null, rootMargin: '100px 0px', threshold: 0 };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target;

      // Pause offscreen <video>
      if (el.tagName === 'VIDEO') {
        if (entry.isIntersecting) el.play();
        else el.pause();
        return;
      }

      // Pause CSS animations on offscreen animated elements
      if (entry.isIntersecting) {
        el.style.animationPlayState = 'running';
      } else {
        el.style.animationPlayState = 'paused';
      }
    });
  }, opts);

  // Observe all <video> elements
  document.querySelectorAll('video').forEach((v) => io.observe(v));

  // Observe animated Beat Glow / desktop elements that should pause offscreen
  document.querySelectorAll(
    '.pattern-rim::after, .pattern-edges::after, .pattern-corners::after, .pattern-sides::after'
  ).forEach(() => {}); // pseudo-elements can't be observed directly; handled via CSS reduce-motion

  // Observe bento media stages with CSS animations
  document.querySelectorAll('.bento-media svg, .bento-media video').forEach((el) => io.observe(el));
})();
