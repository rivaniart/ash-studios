/* ==========================================================================
   ASH STUDIOS — Traced.life-Inspired Interactive Choreography
   Dynamic Year · Google Apps Script Routing · Chat & Popup
   ========================================================================== */

(() => {
  'use strict';

  const TARGET_EMAIL = 'ash@ashstudios.com';
  // Paste your deployed Google Apps Script Web App URL below:
  const APPS_SCRIPT_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

  // 0. Dynamic Copyright Year (auto-updates to 2027+ on Jan 1)
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll('.copyright-year').forEach((el) => {
    el.textContent = currentYear;
  });

  // Shared helper: send form payload to Google Apps Script (with mailto fallback)
  async function sendToStudio(payload, feedbackEl, successMsg) {
    if (feedbackEl) {
      feedbackEl.textContent = 'Sending…';
      feedbackEl.classList.add('is-visible');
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
        if (feedbackEl) feedbackEl.textContent = successMsg;
        return;
      } catch (_) {
        // Fall through to mailto fallback
      }
    }

    const subject = encodeURIComponent(payload._subject || 'Ash Studios Inquiry');
    const body = encodeURIComponent(
      Object.entries(payload)
        .filter(([k]) => !k.startsWith('_'))
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n')
    );
    if (feedbackEl) {
      feedbackEl.innerHTML = `${successMsg} <a href="mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}" style="text-decoration:underline;">Send via email app ↗</a>`;
    }
  }

  // 1. Floating Header Pill Scroll Transition (Centered -> Top-Left)
  const headerBar = document.getElementById('headerBar');
  function updateHeader() {
    if (!headerBar) return;
    headerBar.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  // 2. Animated Pills Timeline Status Cycler
  const timelineStates = [
    { label: 'SINGAPORE · SPATIAL SYSTEMS', dot: 'pill-dot--sage' },
    { label: 'DUBAI · DIGITAL FLAGSHIPS', dot: 'pill-dot--amber' },
    { label: 'MUMBAI · KINETIC MOTION', dot: 'pill-dot--sky' }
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

  // 3. Progressive Blur-to-Sharp Editorial Reveal
  const blurReveal = document.getElementById('blurReveal');
  if (blurReveal) {
    const words = blurReveal.textContent.trim().split(/\s+/);
    blurReveal.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(' ');
  }

  function updateBlurReveal() {
    if (!blurReveal) return;
    const rect = blurReveal.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
    const words = blurReveal.querySelectorAll('.word');
    const sharpCount = Math.floor(progress * words.length);
    words.forEach((word, idx) => {
      word.classList.toggle('is-sharp', idx <= sharpCount);
    });
  }

  // 4. "Four Cities" Carousel (Active Sharp, Neighbors Blurred)
  const diffTrack = document.getElementById('diffTrack');
  const diffSlides = diffTrack ? Array.from(diffTrack.querySelectorAll('.diff-slide')) : [];
  let slideIdx = 0;

  function renderCarousel() {
    if (!diffTrack || diffSlides.length === 0) return;
    const slideWidth = diffSlides[0].getBoundingClientRect().width + 20;
    diffTrack.style.transform = `translateX(-${slideIdx * slideWidth}px)`;
    diffSlides.forEach((s, i) => s.classList.toggle('is-active', i === slideIdx));
  }

  document.getElementById('diffPrev')?.addEventListener('click', () => {
    slideIdx = Math.max(0, slideIdx - 1);
    renderCarousel();
  });
  document.getElementById('diffNext')?.addEventListener('click', () => {
    slideIdx = Math.min(diffSlides.length - 1, slideIdx + 1);
    renderCarousel();
  });

  // 5. Live Studio Clocks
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

  // 6. FAQ Accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    item.querySelector('.faq-item__btn')?.addEventListener('click', () => {
      item.classList.toggle('is-open');
    });
  });

  // 7. Slide-Over Drawers (Book & Brief)
  const backdrop = document.getElementById('drawerBackdrop');
  const drawerBook = document.getElementById('drawerBook');
  const drawerMessage = document.getElementById('drawerMessage');

  function closeDrawers() {
    backdrop?.classList.remove('is-open');
    drawerBook?.classList.remove('is-open');
    drawerMessage?.classList.remove('is-open');
    drawerBook?.setAttribute('aria-hidden', 'true');
    drawerMessage?.setAttribute('aria-hidden', 'true');
  }

  function openDrawer(type) {
    closeDrawers();
    backdrop?.classList.add('is-open');
    const target = type === 'book' ? drawerBook : drawerMessage;
    target?.classList.add('is-open');
    target?.setAttribute('aria-hidden', 'false');
  }

  document.querySelectorAll('[data-open-drawer]').forEach((el) => {
    el.addEventListener('click', () => openDrawer(el.dataset.openDrawer));
  });
  document.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', closeDrawers);
  });
  backdrop?.addEventListener('click', closeDrawers);

  // Slot Selection & Form Submissions
  let selectedSlot = 'Tue · 10:30 AM';
  document.querySelectorAll('.slot-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.slot-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selectedSlot = btn.dataset.slot;
    });
  });

  document.getElementById('bookForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = document.getElementById('bookCity').value;
    const email = document.getElementById('bookEmail').value;
    const company = document.getElementById('bookCompany').value || 'Not specified';
    const fb = document.getElementById('bookFeedback');
    sendToStudio(
      {
        _subject: `Ash Studios Intro Call Request (${city})`,
        Type: 'Intro Call Booking',
        City: city,
        Slot: selectedSlot,
        Email: email,
        Company: company
      },
      fb,
      `Booked: ${selectedSlot} (${city}). Sent to ${TARGET_EMAIL} — we will confirm with ${email} shortly.`
    );
  });

  document.getElementById('messageForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('msgEmail').value;
    const service = document.getElementById('msgService').value;
    const message = document.getElementById('msgBody').value;
    const fb = document.getElementById('msgFeedback');
    sendToStudio(
      {
        _subject: `Ash Studios Project Brief: ${service}`,
        Type: 'Project Brief',
        Discipline: service,
        Email: email,
        Message: message
      },
      fb,
      `Brief sent to ${TARGET_EMAIL}. A studio partner will reply to ${email} within 12 hours.`
    );
  });

  // 8. Email Collection Popup
  const emailPopup = document.getElementById('emailPopup');
  const closePopupBtn = document.getElementById('closePopup');

  function closePopup() {
    emailPopup?.classList.remove('is-open');
    emailPopup?.setAttribute('aria-hidden', 'true');
    try { localStorage.setItem('ash_popup_dismissed', '1'); } catch (_) {}
  }

  if (emailPopup) {
    let dismissed = false;
    try { dismissed = localStorage.getItem('ash_popup_dismissed') === '1'; } catch (_) {}
    if (!dismissed) {
      setTimeout(() => {
        emailPopup.classList.add('is-open');
        emailPopup.setAttribute('aria-hidden', 'false');
      }, 3500);
    }
  }

  closePopupBtn?.addEventListener('click', closePopup);

  document.getElementById('popupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('popupEmail').value;
    const fb = document.getElementById('popupFeedback');
    sendToStudio(
      {
        _subject: 'Ash Studios Dispatch Signup',
        Type: 'Newsletter / Email Popup Signup',
        Email: email
      },
      fb,
      `Thank you — ${email} has been subscribed to Ash Studios dispatches.`
    );
    try { localStorage.setItem('ash_popup_dismissed', '1'); } catch (_) {}
  });

  // 9. Quick Chat Widget
  const chatLauncher = document.getElementById('chatLauncher');
  const chatPanel = document.getElementById('chatPanel');
  const closeChatBtn = document.getElementById('closeChat');
  let chatTopic = 'Brand Identity';

  function toggleChat(forceOpen) {
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !chatPanel?.classList.contains('is-open');
    chatPanel?.classList.toggle('is-open', isOpen);
    chatPanel?.setAttribute('aria-hidden', String(!isOpen));
  }

  chatLauncher?.addEventListener('click', () => toggleChat());
  closeChatBtn?.addEventListener('click', () => toggleChat(false));

  document.querySelectorAll('.chat-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chat-chip').forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      chatTopic = chip.dataset.topic;
    });
  });

  document.getElementById('chatForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('chatEmail').value;
    const msg = document.getElementById('chatMessage').value;
    const fb = document.getElementById('chatFeedback');
    sendToStudio(
      {
        _subject: `Ash Studios Quick Chat: ${chatTopic}`,
        Type: 'Quick Chat',
        Topic: chatTopic,
        Email: email,
        Message: msg
      },
      fb,
      `Message sent to ${TARGET_EMAIL}. We'll reply to ${email} shortly.`
    );
  });

  // 10. Privacy Policy Modal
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
    if (e.key === 'Escape') {
      closeDrawers();
      closePolicy();
      toggleChat(false);
    }
  });

  // Master Scroll Handler
  function onScroll() {
    updateHeader();
    updateBlurReveal();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', renderCarousel);
  onScroll();
})();
