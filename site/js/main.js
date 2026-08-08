// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Contact form — client-side only.
  // NOTE: this form has no backend wired up. To actually receive submissions,
  // connect it to a form service (e.g. Cloudflare Pages Functions, Formspree,
  // Basin) and point the <form action> at it, or replace the code below with
  // a fetch() call to your endpoint.
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.querySelector('#form-status');
      if (note) {
        note.textContent = 'Thanks — this form is not yet connected to an inbox. See README for setup.';
        note.style.color = '#b96f28';
      }
    });
  }
});
