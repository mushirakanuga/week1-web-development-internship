/* ==========================================================================
   NEXORA DIGITAL — Landing Page Interactions
   Pure Vanilla JavaScript
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Menu Toggle
     ------------------------------------------------------------------------ */
  const menuBtn = document.querySelector('[data-nx-menu-btn]');
  const drawer = document.querySelector('[data-nx-drawer]');

  function setDrawerState(open) {
    if (!menuBtn || !drawer) return;
    drawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      setDrawerState(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerState(false);
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('[data-reveal]');
  function revealInViewport() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealItems.forEach((item) => {
      if (item.classList.contains('is-revealed')) return;
      const rect = item.getBoundingClientRect();
      if (rect.top <= vh * 1.1 && rect.bottom >= -40) {
        item.classList.add('is-revealed');
      }
    });
  }

  if (revealItems.length > 0) {
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-revealed'));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
      );
      revealItems.forEach((item) => observer.observe(item));
      revealInViewport();
      window.addEventListener('load', revealInViewport);
      window.addEventListener('hashchange', () => setTimeout(revealInViewport, 50));
      window.addEventListener('scroll', revealInViewport, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     3. Agency Contact Form Validation
     ------------------------------------------------------------------------ */
  const form = document.querySelector('[data-nx-contact-form]');
  if (form) {
    const feedback = document.querySelector('[data-nx-feedback]');

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        if (feedback) {
          feedback.className = 'nx-form-feedback nx-form-feedback--error is-visible';
          feedback.textContent =
            'Please fill in your full name, a valid email address, a valid phone number, and your project message.';
        }
        return;
      }

      const nameField = form.querySelector('#nx-name');
      const clientName = nameField ? nameField.value.trim() : 'there';

      if (feedback) {
        feedback.className = 'nx-form-feedback nx-form-feedback--success is-visible';
        feedback.textContent = `Thank you, ${clientName}! Your project inquiry for NEXORA DIGITAL has been validated and prepared for dispatch.`;
      }

      form.reset();
    });
  }
})();
