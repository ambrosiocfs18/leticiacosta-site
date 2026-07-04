/* ============================================================
   LETÍCIA COSTA – main.js
   Vanilla JS: nav, mobile menu, smooth scroll, scroll reveal
   ============================================================ */

// ─── NAV: sticky shadow on scroll ────────────────────────
const nav = document.querySelector('.nav');

if (nav) {
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 20);
  };

  // Passive listener is fine for class toggling
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

// ─── MOBILE MENU TOGGLE ───────────────────────────────────
const hamburger = document.querySelector('.nav__hamburger');
const mobileMenu = document.querySelector('.nav__mobile');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('is-open');
    mobileMenu.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
    hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      hamburger.setAttribute('aria-label', 'Abrir menu');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && mobileMenu.classList.contains('is-open')) {
      hamburger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      hamburger.setAttribute('aria-label', 'Abrir menu');
    }
  });
}

// ─── SCROLL REVEAL (IntersectionObserver) ────────────────
// Does NOT use window.addEventListener('scroll') – uses IO instead
const revealElements = document.querySelectorAll('.reveal');

if (revealElements.length > 0) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    // Immediately show all elements for reduced-motion users
    revealElements.forEach(el => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // Stagger siblings inside the same parent
            const siblings = entry.target.parentElement?.querySelectorAll('.reveal:not(.is-visible)');
            let delay = 0;

            if (siblings && siblings.length > 1) {
              siblings.forEach((sib, idx) => {
                if (sib === entry.target) delay = idx * 80;
              });
            }

            setTimeout(() => {
              entry.target.classList.add('is-visible');
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(el => observer.observe(el));
  }
}

// ─── SMOOTH SCROLL for anchor links ──────────────────────
// Native scroll-behavior: smooth is set in CSS,
// but this ensures the offset accounts for the sticky nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;

    e.preventDefault();
    const navHeight = nav ? nav.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});
