// Aftertone v2.7.0 — Split Sticky Accordion FAQ ("Questions & answers.")
(() => {
  const FAQS = [
    {
      q: 'Which music apps does it work with?',
      a: 'Spotify and Apple Music for Windows. Aftertone reads local Windows media sessions directly via GSMTC — no login, no OAuth, no API keys.',
    },
    {
      q: 'Which PCs does it run on?',
      a: 'Any 64-bit PC running Windows 10 or 11. Aftertone is a single portable executable — zero installer bloat.',
    },
    {
      q: 'How does the free trial work?',
      a: 'Aftertone is free for 2 days, then yours to keep with a one-time purchase. Every update is free.',
    },
    {
      q: 'Is it a subscription?',
      a: 'No. Pay once and keep it. There are no recurring licences or hidden fees.',
    },
    {
      q: 'Do I need to sign in to Spotify?',
      a: 'No. Aftertone reads local media sessions without a Spotify login, Apple ID, or any account.',
    },
    {
      q: 'How do I install it?',
      a: 'Download the portable .exe for Windows 10/11 (x64), run it, and Aftertone floats at the top of your screen. No installer required.',
    },
    {
      q: 'Where do the lyrics come from?',
      a: 'Lyrics are synced via LRCLIB with enhanced LRC word timing, shown in five styles: Lines, Big Words, Lens, Stars, Terminal.',
    },
    {
      q: 'Does Aftertone collect my data?',
      a: 'No account, no analytics, no tracking. Your music and listening diary stay on your PC.',
    },
    {
      q: 'How do updates work?',
      a: 'Every update is free. Replace the portable .exe with the newer version; your settings and diary are preserved.',
    },
    {
      q: 'How do I uninstall it?',
      a: 'Aftertone is portable with no installer — simply delete the .exe and your listening diary folder if you no longer need it.',
    },
  ];

  const mount = () => {
    const container = document.getElementById('accordion-faq');
    if (!container) return;
    container.innerHTML = '';

    FAQS.forEach((faq, i) => {
      const row = document.createElement('div');
      row.className = 'faq-row';
      row.setAttribute('role', 'button');
      row.setAttribute('aria-expanded', 'false');
      row.setAttribute('aria-controls', `faq-answer-${i}`);
      row.tabIndex = 0;

      row.innerHTML = `
        <div class="faq-q">${escapeHtml(faq.q)}</div>
        <div class="faq-toggle" aria-hidden="true">+</div>
        <div class="faq-a" id="faq-answer-${i}" hidden>${escapeHtml(faq.a)}</div>
      `;

      const toggle = row.querySelector('.faq-toggle');
      const answer = row.querySelector('.faq-a');

      const open = () => {
        row.setAttribute('aria-expanded', 'true');
        toggle.textContent = '×';
        answer.hidden = false;
        // Smooth expand: measure then set grid-template-rows
        requestAnimationFrame(() => {
          const h = answer.scrollHeight;
          answer.style.gridTemplateRows = '1fr';
          answer.style.maxHeight = h + 'px';
        });
      };

      const close = () => {
        row.setAttribute('aria-expanded', 'false');
        toggle.textContent = '+';
        answer.style.gridTemplateRows = '0fr';
        answer.style.maxHeight = '0';
        answer.addEventListener(
          'transitionend',
          () => {
            if (row.getAttribute('aria-expanded') === 'false') answer.hidden = true;
          },
          { once: true }
        );
      };

      const toggleRow = () => {
        if (row.getAttribute('aria-expanded') === 'true') close();
        else open();
      };

      row.addEventListener('click', toggleRow);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleRow();
        }
      });

      container.appendChild(row);
    });
  };

  const escapeHtml = (s) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  window.mountFaq = mount;
})();
