/* ============================================================
   CHETHAN A — PORTFOLIO SCRIPT
   Description: All interactivity, animations & form handling
   Sections:
     1.  EmailJS Configuration
     2.  Loading Screen
     3.  Navigation
     4.  Scroll Progress Bar
     5.  Typing Animation
     6.  Particle Background
     7.  Scroll Reveal
     8.  Animated Counters
     9.  Project Modals
    10.  Contact Form
    11.  Back to Top
    12.  Toast Notifications
    13.  Keyboard & Focus Management
    14.  Init
============================================================ */

'use strict';

/* ============================================================
   1. EMAILJS CONFIGURATION
   Credentials are loaded from config.js (gitignored).
   See config.js for setup instructions.
   Never commit real keys to a public repository.
============================================================ */
// EMAILJS_CONFIG is defined in config.js — loaded before this script in index.html

/* ============================================================
   2. LOADING SCREEN
   Waits for page load, then fades out after a brief delay.
============================================================ */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  const hide = () => {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 600);
  };

  if (document.readyState === 'complete') {
    setTimeout(hide, 1800);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 1800));
  }
}

/* ============================================================
   3. NAVIGATION
   - Solid background on scroll
   - Hamburger menu toggle
   - Active link based on scroll position
============================================================ */
function initNavigation() {
  const navbar   = document.getElementById('navbar');
  const menuBtn  = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  const allLinks = document.querySelectorAll('.nav-link');

  if (!navbar) return;

  function updateNav() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    const sections = document.querySelectorAll('section[id], header[id]');
    let currentId  = '';

    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= 100) {
        currentId = sec.id;
      }
    });

    allLinks.forEach((link) => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${currentId}`
      );
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-times" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      });
    });
  }
}

/* ============================================================
   4. SCROLL PROGRESS BAR
============================================================ */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress  = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  }, { passive: true });
}

/* ============================================================
   5. TYPING ANIMATION
   Cycles through role phrases with a typewriter effect.
============================================================ */
function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'scalable backends.',
    'clean user interfaces.',
    'reliable REST APIs.',
    'real-world solutions.',
  ];

  let phraseIndex  = 0;
  let charIndex    = 0;
  let isDeleting   = false;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = current.slice(0, --charIndex);
    } else {
      el.textContent = current.slice(0, ++charIndex);
    }

    let delay = isDeleting ? 50 : 90;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting   = false;
      phraseIndex  = (phraseIndex + 1) % phrases.length;
      delay        = 300;
    }

    setTimeout(type, delay);
  }

  type();
}

/* ============================================================
   6. PARTICLE BACKGROUND (Canvas)
   Lightweight canvas dots connecting on proximity.
============================================================ */
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx    = canvas.getContext('2d');
  let particles = [];
  const COUNT   = 55;
  const MAX_DIST = 130;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticle() {
    return {
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r:  Math.random() * 1.5 + 0.5,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, createParticle);
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(96,165,250,0.5)';
      ctx.fill();
    });

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MAX_DIST) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(96,165,250,${0.12 * (1 - dist / MAX_DIST)})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  init();
  animate();
  window.addEventListener('resize', init, { passive: true });
}

/* ============================================================
   7. SCROLL REVEAL
   IntersectionObserver marks .reveal elements as .visible.
============================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ============================================================
   8. ANIMATED COUNTERS
   Count-up animation for .stat-num elements.
============================================================ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el     = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);

        // Only add '+' for values >= 100
        const suffix   = target >= 100 ? '+' : '';
        const duration = 1600;
        const steps    = 40;
        const stepVal  = target / steps;
        let current    = 0;
        let count      = 0;

        const tick = () => {
          count++;
          current = Math.min(Math.round(stepVal * count), target);
          el.textContent = current + suffix;
          if (count < steps) {
            setTimeout(tick, duration / steps);
          }
        };

        tick();
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ============================================================
   9. PROJECT MODALS
   Open, close, focus trap, keyboard handling.
============================================================ */
let lastFocusedElement = null;

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;

  lastFocusedElement = document.activeElement;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Move focus to close button
  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) {
    setTimeout(() => closeBtn.focus(), 50);
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;

  modal.classList.remove('active');
  document.body.style.overflow = '';

  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

function initModals() {
  // Close on backdrop click
  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal.id);
    });
  });
}

// Expose to inline onclick handlers
window.openModal  = openModal;
window.closeModal = closeModal;

/* ============================================================
   10. CONTACT FORM
   Client-side validation + EmailJS send.
============================================================ */
function initContactForm() {
  const form      = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const btnText   = document.getElementById('btn-text');
  const btnLoad   = document.getElementById('btn-loading');
  const status    = document.getElementById('form-status');

  if (!form) return;

  // Initialize EmailJS once
  if (
    typeof EMAILJS_CONFIG !== 'undefined' &&
    EMAILJS_CONFIG.publicKey &&
    EMAILJS_CONFIG.publicKey !== 'EMAILJS_PUBLIC_KEY'
  ) {
    emailjs.init(EMAILJS_CONFIG.publicKey);
  }

  // Field validators
  const validators = {
    'contact-name':    (v) => v.trim().length >= 2  ? '' : 'Please enter your name.',
    'contact-email':   (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.',
    'contact-subject': (v) => v.trim().length >= 3  ? '' : 'Subject is required.',
    'contact-message': (v) => v.trim().length >= 10 ? '' : 'Message must be at least 10 characters.',
  };

  function validateField(id) {
    const input   = document.getElementById(id);
    const errorEl = document.getElementById(id.replace('contact-', '') + '-error');
    if (!input || !validators[id]) return true;

    const error = validators[id](input.value);
    if (errorEl) errorEl.textContent = error;
    input.classList.toggle('error', !!error);
    return !error;
  }

  // Live validation on blur
  Object.keys(validators).forEach((id) => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('blur',  () => validateField(id));
      input.addEventListener('input', () => validateField(id));
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all fields
    const valid = Object.keys(validators).map(validateField).every(Boolean);
    if (!valid) return;

    // Show loading state
    btnText.hidden = true;
    btnLoad.hidden = false;
    submitBtn.disabled = true;
    status.className   = '';
    status.textContent = '';

    try {
      if (
        !EMAILJS_CONFIG.serviceId  || EMAILJS_CONFIG.serviceId  === 'EMAILJS_SERVICE_ID' ||
        !EMAILJS_CONFIG.templateId || EMAILJS_CONFIG.templateId === 'EMAILJS_TEMPLATE_ID'
      ) {
        throw new Error('EmailJS not configured. Please contact via email directly.');
      }

      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        form
      );

      status.textContent = '✓ Message sent! I\'ll get back to you within 24 hours.';
      status.className   = 'success';
      form.reset();

    } catch (err) {
      const isConfig = err.message && err.message.includes('not configured');
      status.textContent = isConfig
        ? '⚠ Contact form setup pending. Please email achethan777@gmail.com directly.'
        : '✗ Failed to send. Please email achethan777@gmail.com directly.';
      status.className = 'error';

    } finally {
      btnText.hidden     = false;
      btnLoad.hidden     = true;
      submitBtn.disabled = false;
    }
  });
}

/* ============================================================
   11. BACK TO TOP
============================================================ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   12. TOAST NOTIFICATIONS
============================================================ */
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ============================================================
   13. KEYBOARD & FOCUS MANAGEMENT
============================================================ */
function initKeyboard() {
  document.addEventListener('keydown', (e) => {
    // Close modal on Escape
    if (e.key === 'Escape') {
      const openModal = document.querySelector('.modal.active');
      if (openModal) closeModal(openModal.id);
    }
  });
}

/* ============================================================
   14. INIT — Run everything on DOMContentLoaded
============================================================ */
// Theme toggle functionality
function initThemeToggle() {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;
  // Load saved theme
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.body.classList.add('dark');
  // Update button label
  const updateLabel = () => {
    const isDark = document.body.classList.contains('dark');
    button.textContent = isDark ? 'Light' : 'Dark';
    button.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  };
  updateLabel();
  button.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateLabel();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollProgress();
  initCounters();
  initModals();
  initContactForm();
  initBackToTop();
  initKeyboard();
});
