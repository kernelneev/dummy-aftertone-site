import { DOWNLOAD_URL, VERSION } from './site-config.js';

(() => {
  // ---------- Shared: focus trap ----------
  const FOCUSABLE_SELECTOR =
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function trapFocus(el) {
    const focusables = el.querySelectorAll(FOCUSABLE_SELECTOR);
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const handler = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first || document.activeElement === el) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    el.addEventListener('keydown', handler);
    return () => el.removeEventListener('keydown', handler);
  }

  function closeModal(backdrop) {
    backdrop.classList.remove('open');
    setTimeout(() => backdrop.remove(), 300);
  }

  // ---------- Purchase Modal ----------
  function openPurchaseModal() {
    // Remove any existing backdrops first
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.remove());

    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop open';
    backdrop.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-label="Buy Aftertone">
        <div class="modal-header">
          <div class="ringed-disc"></div>
          <h2>Aftertone — A record player, for your PC</h2>
        </div>
        <div class="modal-body">
          <div class="price-line">$11.99</div>
          <p class="price-note">One-time purchase. No subscription.</p>
          <ul class="checklist">
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>The island</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Clock Player</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Desktop record</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Live lyrics</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Beat Glow &amp; more</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Free updates</li>
          </ul>
          <div class="email-row">
            <input type="email" placeholder="Email (optional)" />
          </div>
          <div class="codetoggle">
            <button type="button" class="toggle-btn">Have a creator&rsquo;s code?</button>
            <div class="refcode-row">
              <input type="text" placeholder="Enter code" maxlength="12" />
            </div>
          </div>
          <p class="refund-note">On up to two of your PCs. Try it free for 2 days first.</p>
        </div>
        <div class="modal-footer">
          <button type="button" class="modal-btn secondary">Close</button>
          <button type="button" class="modal-btn primary">Buy Aftertone</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const toggleBtn = backdrop.querySelector('.toggle-btn');
    const refRow = backdrop.querySelector('.refcode-row');
    let refOpen = false;
    toggleBtn.addEventListener('click', () => {
      refOpen = !refOpen;
      refRow.classList.toggle('open', refOpen);
      toggleBtn.textContent = refOpen ? 'Hide creator&rsquo;s code' : 'Have a creator&rsquo;s code?';
    });

    // Auto-fill ref from ?ref= into sessionStorage
    const refParam = new URLSearchParams(window.location.search).get('ref');
    if (refParam) {
      try {
        sessionStorage.setItem('aftertone_ref', refParam);
      } catch (e) {
        // storage unavailable, ignore
      }
    }
    const refInput = refRow.querySelector('input');
    const storedRef = (() => {
      try {
        return sessionStorage.getItem('aftertone_ref');
      } catch (e) {
        return null;
      }
    })();
    if (storedRef && refInput) refInput.value = storedRef;

    const closeBtn = backdrop.querySelector('.modal-btn.secondary');
    const buyBtn = backdrop.querySelector('.modal-btn.primary');
    const handler = trapFocus(backdrop);

    const doClose = () => {
      handler();
      closeModal(backdrop);
    };

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) doClose();
    });
    closeBtn.addEventListener('click', doClose);
    buyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      // Placeholder commerce hook
      console.log('Aftertone: purchase', { price: '$11.99', ref: refInput ? refInput.value : null });
      doClose();
    });
    backdrop.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') doClose();
    });

    // Focus first focusable
    requestAnimationFrame(() => {
      const first = backdrop.querySelector(FOCUSABLE_SELECTOR);
      if (first) first.focus();
    });
  }

  // ---------- Mobile Handoff Modal ----------
  function isMobileUA() {
    return /iPhone|iPad|Android/i.test(navigator.userAgent);
  }

  function openHandoffModal(onOpenPurchase) {
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.remove());

    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop open';
    backdrop.innerHTML = `
      <div class="modal handoff-modal" role="dialog" aria-modal="true" aria-label="Aftertone is a Windows app">
        <div class="handoff-header">
          <h2 class="handoff-hed">Aftertone is a Windows app.</h2>
          <p class="handoff-sub">Aftertone installs on Windows 10 or 11 (x64). Share the download page with your Windows PC.</p>
          <div class="handoff-actions">
            <button type="button" class="handoff-btn copy" id="handoff-copy">Copy link</button>
            <button type="button" class="handoff-btn mail" id="handoff-mail">Email it to me</button>
            <button type="button" class="handoff-btn open-purchase" id="handoff-purchase">Open purchase</button>
          </div>
        </div>
        <div class="handoff-divider"></div>
        <p class="handoff-note">Open the downloaded Setup file on your PC to install Aftertone.</p>
      </div>
    `;
    document.body.appendChild(backdrop);

    const copyBtn = backdrop.querySelector('#handoff-copy');
    const mailBtn = backdrop.querySelector('#handoff-mail');
    const purchaseBtn = backdrop.querySelector('#handoff-purchase');
    const downloadPage = new URL(DOWNLOAD_URL, window.location.origin).href;

    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(downloadPage);
      copyBtn.textContent = 'Copied &check;';
      copyBtn.classList.add('copied');
      setTimeout(() => {
        copyBtn.textContent = 'Copy link';
        copyBtn.classList.remove('copied');
      }, 2000);
    });
    mailBtn.addEventListener('click', () => {
      window.location.href = 'mailto:?subject=Aftertone%20for%20Windows&body=' +
        encodeURIComponent('Download Aftertone ' + VERSION + '\n\n' + downloadPage);
    });
    purchaseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal(backdrop);
      openPurchaseModal();
    });

    const handler = trapFocus(backdrop);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        handler();
        closeModal(backdrop);
      }
    });
    backdrop.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        handler();
        closeModal(backdrop);
      }
    });
    requestAnimationFrame(() => {
      const first = backdrop.querySelector(FOCUSABLE_SELECTOR);
      if (first) first.focus();
    });
  }

  // Wire up purchase modals on [data-open-purchase] elements
  function wirePurchase() {
    document.querySelectorAll('[data-open-purchase]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openPurchaseModal();
      });
    });
  }

  // Wire up mobile handoff on download CTAs
  function wireHandoff() {
    if (!isMobileUA()) return;
    document.querySelectorAll('.btn-download').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openHandoffModal();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      wirePurchase();
      wireHandoff();
    });
  } else {
    wirePurchase();
    wireHandoff();
  }

  // Expose
  window.openPurchaseModal = openPurchaseModal;
  window.openHandoffModal = openHandoffModal;
})();
