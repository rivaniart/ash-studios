/* ==========================================================================
   ASH DESIGNS — Blended Black & White + Moving Elements
   ========================================================================== */

(() => {
  'use strict';

  const PUBLIC_EMAIL = 'ash@ashstudios.com';
  // Paste your deployed Google Apps Script Web App URL below:
  const APPS_SCRIPT_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

  // 1. Dynamic Copyright Year (auto-updates to 2027+ on Jan 1)
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll('.copyright-year').forEach((el) => {
    el.textContent = currentYear;
  });

  // 2. Floating Header Pill Scroll Transition (Centered -> Top-Left)
  const headerBar = document.getElementById('headerBar');
  function updateHeader() {
    headerBar?.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // 3. Animated Pills Timeline Status Cycler
  const timelineStates = [
    { label: 'SINGAPORE · BRAND & WEB', dot: 'pill-dot--sage' },
    { label: 'DUBAI · DIGITAL FLAGSHIPS', dot: 'pill-dot--amber' },
    { label: 'MUMBAI · DESIGN SYSTEMS', dot: 'pill-dot--sky' }
  ];
  let tlIdx = 0;
  const tlLabel = document.getElementById('timelineLabel');
  const tlDot = document.getElementById('timelineDot');

  setInterval(() => {
    tlIdx = (tlIdx + 1) % timelineStates.length;
    const state = timelineStates[tlIdx];
    if (tlLabel) tlLabel.textContent = state.label;
    if (tlDot) tlDot.className = `pill-dot ${state.dot}`;
  }, 2800);

  // 4. Live Studio Clocks
  const cityClocks = document.querySelectorAll('[data-city-tz]');
  const footerClock = document.getElementById('footerClock');

  function updateClocks() {
    const now = new Date();
    cityClocks.forEach((el) => {
      try {
        el.textContent = new Intl.DateTimeFormat('en-GB', {
          timeZone: el.dataset.cityTz,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(now);
      } catch (_) {}
    });
    if (footerClock) {
      try {
        const sgTime = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Singapore',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(now);
        footerClock.textContent = `SINGAPORE — ${sgTime} SGT`;
      } catch (_) {}
    }
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  // 6. Copy Virtual Phone Number
  const copyBtn = document.getElementById('copyPhoneBtn');
  copyBtn?.addEventListener('click', async () => {
    const val = copyBtn.dataset.copy || '+917021909837';
    try {
      await navigator.clipboard.writeText(val);
      copyBtn.textContent = 'Copied';
      setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
    } catch (_) {
      copyBtn.textContent = val;
    }
  });

  // 7. Inbuilt Contact Form (Google Apps Script + mailto fallback)
  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('contactEmail').value;
    const phone = document.getElementById('contactPhone').value || 'Not provided';
    const message = document.getElementById('contactMessage').value;

    const payload = {
      _subject: 'Ash Designs Inquiry',
      Email: email,
      Phone: phone,
      Message: message
    };

    if (contactFeedback) {
      contactFeedback.textContent = 'Sending…';
      contactFeedback.classList.add('is-visible');
    }

    const isConfigured = APPS_SCRIPT_URL && !APPS_SCRIPT_URL.startsWith('PASTE_');
    if (isConfigured) {
      try {
        await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        if (contactFeedback) {
          contactFeedback.textContent = `Message received. We will reply to ${email} shortly.`;
        }
        contactForm.reset();
        return;
      } catch (_) {}
    }

    const subject = encodeURIComponent('Ash Designs Inquiry');
    const body = encodeURIComponent(`Email: ${email}\nPhone: ${phone}\n\n${message}`);
    if (contactFeedback) {
      contactFeedback.innerHTML = `Message prepared. <a href="mailto:${PUBLIC_EMAIL}?subject=${subject}&body=${body}" style="text-decoration:underline;">Send via email app ↗</a>`;
    }
  });

  // 8. Privacy Policy Modal
  const privacyModal = document.getElementById('privacyModal');
  function openPolicy() {
    privacyModal?.classList.add('is-open');
    privacyModal?.setAttribute('aria-hidden', 'false');
  }
  function closePolicy() {
    privacyModal?.classList.remove('is-open');
    privacyModal?.setAttribute('aria-hidden', 'true');
  }
  document.querySelectorAll('[data-open-policy]').forEach((btn) => {
    btn.addEventListener('click', openPolicy);
  });
  document.getElementById('closePolicy')?.addEventListener('click', closePolicy);
  privacyModal?.addEventListener('click', (e) => {
    if (e.target === privacyModal) closePolicy();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePolicy();
  });
})();
