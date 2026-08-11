/* ============================================================
   SHANMUGAPRIYA M — PORTFOLIO  |  script.js
   ============================================================ */

'use strict';

/* ---- DOM REFERENCES ---- */
const navbar       = document.getElementById('navbar');
const hamburger    = document.getElementById('hamburger');
const navLinks     = document.getElementById('navLinks');
// Exclude resume link from close-on-click AND from active-link tracking
const navAnchors   = navLinks ? navLinks.querySelectorAll('a[href^="#"]') : [];
const contactForm  = document.getElementById('contactForm');
const formNote     = document.getElementById('formNote');
const scrollTopBtn = document.getElementById('scrollTop');

/* ============================================================
   1. NAVBAR — SCROLL SHADOW
   ============================================================ */
function handleNavbarScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

/* ============================================================
   2. HAMBURGER MENU
   ============================================================ */
function openMenu() {
  navLinks.classList.add('open');
  hamburger.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navLinks.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

if (hamburger) hamburger.addEventListener('click', () =>
  navLinks.classList.contains('open') ? closeMenu() : openMenu()
);

navAnchors.forEach(link => link.addEventListener('click', closeMenu));

document.addEventListener('click', (e) => {
  if (navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)) closeMenu();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    closeMenu();
    hamburger.focus();
  }
});

/* ============================================================
   3. ACTIVE NAV LINK ON SCROLL
   ============================================================ */
const sections    = document.querySelectorAll('main section[id]');
const allNavLinks = document.querySelectorAll('.nav-links a[href^="#"]');

function getNavHeight() {
  // Read the actual computed height of the navbar element — reliable across breakpoints
  return navbar ? navbar.offsetHeight : 64;
}

function setActiveLink() {
  const scrollY = window.scrollY + getNavHeight() + 20;

  let currentId = '';
  sections.forEach(s => { if (s.offsetTop <= scrollY) currentId = s.id; });

  allNavLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

/* ============================================================
   4. FADE-IN ON SCROLL (IntersectionObserver)
   ============================================================ */
const fadeEls = document.querySelectorAll('.fade-in');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }),
    { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
  );
  fadeEls.forEach(el => {
    // Elements already in viewport on load (e.g. hero) — make visible immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
    } else {
      io.observe(el);
    }
  });
} else {
  fadeEls.forEach(el => el.classList.add('visible'));
}

/* ============================================================
   5. TYPING ANIMATION (hero tagline)
   ============================================================ */
const typingEl     = document.getElementById('typingText');
const typingCursor = document.querySelector('.typing-cursor');
const phrases = [
  'Python & SQL Enthusiast',
  'Web Development Learner',
  'Data Analysis Explorer',
  'Aspiring IT Professional',
];

let phraseIdx = 0, charIdx = 0, deleting = false;
let typingTimer = null;

function scheduleType(delay) {
  clearTimeout(typingTimer);
  typingTimer = setTimeout(runType, delay);
}

function runType() {
  const current = phrases[phraseIdx];

  if (!deleting) {
    charIdx++;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      // Finished typing — pause then start deleting
      scheduleType(2200);
      deleting = true;
      return;
    }
    scheduleType(65);
  } else {
    charIdx--;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      // Finished deleting — move to next phrase
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      scheduleType(420);
      return;
    }
    scheduleType(38);
  }
}

if (typingEl) {
  // Hide cursor until typing begins so there's no orphan blinking bar
  if (typingCursor) typingCursor.style.opacity = '0';
  setTimeout(() => {
    if (typingCursor) typingCursor.style.opacity = '';
    scheduleType(0);
  }, 800);
}

/* ============================================================
   RESUME BUTTON — auto-download PDF if present, else open resume.html
   ============================================================ */
const resumeBtn = document.getElementById('resumeBtn');
if (resumeBtn) {
  resumeBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    const pdfPath = 'Shanmugapriya_M_Resume.pdf';

    // fetch() fails on file:// protocol — detect and skip straight to fallback
    if (window.location.protocol === 'file:') {
      window.open('resume.html', '_blank', 'noopener,noreferrer');
      return;
    }

    try {
      const res = await fetch(pdfPath, { method: 'HEAD' });
      if (res.ok) {
        const a = document.createElement('a');
        a.href = pdfPath;
        a.download = 'Shanmugapriya_M_Resume.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        window.open('resume.html', '_blank', 'noopener,noreferrer');
      }
    } catch {
      window.open('resume.html', '_blank', 'noopener,noreferrer');
    }
  });
}

/* ============================================================
   6. SCROLL TO TOP BUTTON
   ============================================================ */
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   7. CONTACT FORM — FRONTEND VALIDATION
   ============================================================ */
function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function setError(fieldId, errorId, msg) {
  const f = document.getElementById(fieldId);
  const e = document.getElementById(errorId);
  if (f) f.classList.add('error');
  if (e) e.textContent = msg;
}

function clearError(fieldId, errorId) {
  const f = document.getElementById(fieldId);
  const e = document.getElementById(errorId);
  if (f) f.classList.remove('error');
  if (e) e.textContent = '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateForm() {
  let ok = true;

  clearError('name', 'nameError');
  const name = getVal('name');
  if (!name)           { setError('name','nameError','Please enter your name.');                 ok = false; }
  else if (name.length < 2) { setError('name','nameError','Name must be at least 2 characters.'); ok = false; }

  clearError('email', 'emailError');
  const email = getVal('email');
  if (!email)               { setError('email','emailError','Please enter your email address.');       ok = false; }
  else if (!isValidEmail(email)) { setError('email','emailError','Please enter a valid email address.'); ok = false; }

  clearError('message', 'messageError');
  const msg = getVal('message');
  if (!msg)           { setError('message','messageError','Please enter a message.');                         ok = false; }
  else if (msg.length < 10) { setError('message','messageError','Message must be at least 10 characters.'); ok = false; }

  return ok;
}

['name', 'email', 'message'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => clearError(id, `${id}Error`));
});

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = '';
    formNote.className = 'form-note';

    if (!validateForm()) return;

    const btn = contactForm.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

    setTimeout(() => {
      formNote.textContent =
        'Thanks for reaching out! This form isn\'t connected to a backend yet — please email directly at Priyaselvam9943@gmail.com';
      formNote.classList.add('success');
      if (btn) { btn.disabled = false; btn.textContent = 'Send Message'; }
      contactForm.reset();
    }, 800);
  });
}

/* ============================================================
   8. SMOOTH SCROLL (offset for sticky navbar)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href');
    // Skip empty hashes entirely — don't preventDefault, let browser handle
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = getNavHeight();
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});
