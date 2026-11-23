// Aftertone v2.7.0 — Auto-mounts <GlassButton> into [data-liquid-glass] elements.
// Preserves text, href, data-open-purchase, data-jump, and click handlers.
import React from 'react';
import ReactDOM from 'react-dom/client';
import GlassButton from '../components/GlassButton.jsx';

export function mountGlass() {
  const targets = document.querySelectorAll('[data-liquid-glass]');

  targets.forEach((el) => {
    const href = el.getAttribute('href') || undefined;
    const variant = el.getAttribute('data-variant') || 'clear';
    const overLight = el.getAttribute('data-over-light') === 'true';
    const elasticity = el.getAttribute('data-elasticity')
      ? parseFloat(el.getAttribute('data-elasticity'))
      : undefined;
    const innerHTML = el.innerHTML;
    const asTag =
      el.tagName.toLowerCase() === 'div'
        ? 'div'
        : href
        ? 'a'
        : 'button';

    const inNavbar = !!el.closest('header.navbar');
    const padding = inNavbar ? '0.375rem 0.875rem' : (el.getAttribute('data-padding') || undefined);
    const fontSize = inNavbar ? 'var(--text-xs, 0.75rem)' : undefined;

    // Clear the host element so React can take over the DOM cleanly
    el.innerHTML = '';

    const root = ReactDOM.createRoot(el);
    root.render(
      <GlassButton
        asTag={asTag}
        href={href}
        variant={variant}
        overLight={overLight}
        elasticity={elasticity}
        padding={padding}
        fontSize={fontSize}
        data-open-purchase={
          el.hasAttribute('data-open-purchase') ? '' : undefined
        }
        data-jump={el.getAttribute('data-jump') || undefined}
        innerHTML={innerHTML}
      />
    );
  });
}

export default mountGlass;
