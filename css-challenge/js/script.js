/* ==========================================================================
   Task 3: CSS Challenge Interactive Controls
   Pure Vanilla JavaScript
   ========================================================================== */

(function () {
  'use strict';

  /* Mobile Nav */
  const menuBtn = document.querySelector('[data-cc-menu-btn]');
  const mobileNav = document.querySelector('[data-cc-mobile-nav]');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const open = !mobileNav.classList.contains('is-open');
      mobileNav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Flexbox Interactive Align-Items / Justify-Content Switcher */
  const flexContainer = document.querySelector('[data-flex-showcase]');
  const alignButtons = document.querySelectorAll('[data-flex-align]');

  if (flexContainer && alignButtons.length > 0) {
    alignButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-flex-align');
        flexContainer.style.alignItems = value;
        alignButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });
  }

  /* Animation Challenge Controls */
  const spinnerEl = document.querySelector('[data-spinner]');
  const spinnerToggle = document.querySelector('[data-toggle-spinner]');
  if (spinnerEl && spinnerToggle) {
    spinnerToggle.addEventListener('click', () => {
      const paused = spinnerEl.classList.toggle('is-paused');
      spinnerToggle.textContent = paused ? 'Resume Spinner' : 'Pause Spinner';
    });
  }

  const fadeBox = document.querySelector('[data-fade-demo]');
  const replayBtn = document.querySelector('[data-replay-fade]');
  if (fadeBox && replayBtn) {
    replayBtn.addEventListener('click', () => {
      fadeBox.style.animation = 'none';
      void fadeBox.offsetWidth;
      fadeBox.style.animation = '';
    });
  }

  const underlineLinks = document.querySelectorAll('[data-underline-link]');
  underlineLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      underlineLinks.forEach((item) => item.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });
})();
