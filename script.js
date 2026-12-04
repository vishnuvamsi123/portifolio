/**
 * Vamsi Mallula — Portfolio script.js
 * navbar scroll | mobile menu | scroll reveal |
 * counter animation | smooth scroll | form | back-to-top
 */
'use strict';

// ── DOM refs ─────────────────────────────────
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-menu');
const navLinks  = document.querySelectorAll('.nav-link');
const btt       = document.getElementById('back-to-top');
const form      = document.getElementById('contact-form');
const formMsg   = document.getElementById('form-success');
const animEls   = document.querySelectorAll('[data-animate]');
const statEls   = document.querySelectorAll('.stat-num[data-count]');

// ── Navbar scroll ────────────────────────────
function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 20);
  btt.classList.toggle('visible', y > 400);
  // Active link highlight
  let cur = '';
  document.querySelectorAll('section[id]').forEach(s => {
    if (y >= s.offsetTop - 130) cur = s.id;
  });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${cur}`));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Hamburger / mobile menu ──────────────────
function setMenu(open) {
  navMenu.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}
hamburger.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
navLinks.forEach(l => l.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', e => { if (!navbar.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); hamburger.focus(); } });
window.addEventListener('resize', () => { if (window.innerWidth >= 768) setMenu(false); }, { passive: true });

// ── Scroll reveal ────────────────────────────
const revObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 75);
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
animEls.forEach(el => revObs.observe(el));

// ── Counter animation ─────────────────────────
function animCount(el, target, dur = 1200) {
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    const ease = 1 - (1 - p) ** 2;
    el.textContent = Math.floor(ease * target) + (p < 1 ? '' : '+');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const cntObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animCount(e.target, +e.target.dataset.count);
      cntObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
statEls.forEach(el => cntObs.observe(el));

// ── Smooth scroll with nav offset ───────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 8;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});

// ── Back to top ──────────────────────────────
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Contact form ─────────────────────────────
if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const name    = form.elements.name.value.trim();
    const email   = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !email || !message) {
      formMsg.style.color = '#D93025';
      formMsg.textContent = '⚠️ Please fill in all required fields.';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formMsg.style.color = '#D93025';
      formMsg.textContent = '⚠️ Please enter a valid email address.';
      return;
    }
    const subject = form.elements.subject.value.trim() || 'Portfolio inquiry';
    const body = 'Name: '+name+'\nEmail: '+email+'\n\n'+message;
    window.location.href = 'mailto:vishnumallula12@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    formMsg.textContent = 'Your email app should open. Send your message there.';
  });
}

// ── Skill tag tap feedback ───────────────────
document.querySelectorAll('.stag').forEach(t => {
  t.addEventListener('click', function () {
    this.style.transform = 'scale(.9)';
    setTimeout(() => { this.style.transform = ''; }, 140);
  });
});

console.log('%c👋 Vamsi Mallula Portfolio', 'color:#C47B5A;font-weight:bold;font-size:14px');