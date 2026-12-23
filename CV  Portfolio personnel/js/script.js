/* ══════════════════════════════════════════
   SALSABIL HOSNI — Portfolio · script.js
══════════════════════════════════════════ */

/* ── Footer year ── */
document.getElementById('year').textContent = new Date().getFullYear();

/* ══════════════════════════════════════════
   NAVBAR: scroll style + active link
══════════════════════════════════════════ */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
const backToTop = document.getElementById('back-to-top');

function onScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('visible', window.scrollY > 400);

  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ══════════════════════════════════════════
   HAMBURGER MENU
══════════════════════════════════════════ */
const hamburger  = document.querySelector('.hamburger');
const mobileLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = mobileLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});
mobileLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

/* ══════════════════════════════════════════
   TYPED TEXT EFFECT
══════════════════════════════════════════ */
const roles = [
  'Digital Designer',
  'AI Enthusiast',
  'Creative Problem Solver',
];

const typedEl  = document.querySelector('.typed-text');
let roleIdx  = 0;
let charIdx  = 0;
let deleting = false;

function typeLoop() {
  const word = roles[roleIdx % roles.length];
  if (!deleting) {
    charIdx++;
    typedEl.textContent = word.slice(0, charIdx);
    if (charIdx === word.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    charIdx--;
    typedEl.textContent = word.slice(0, charIdx);
    if (charIdx === 0) { deleting = false; roleIdx++; }
  }
  setTimeout(typeLoop, deleting ? 55 : 90);
}
typeLoop();

/* ══════════════════════════════════════════
   SCROLL-REVEAL (IntersectionObserver)
══════════════════════════════════════════ */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const delay = siblings.indexOf(entry.target) * 80;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── Section titles animate their underline ── */
const titleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      titleObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.section-title').forEach(el => titleObserver.observe(el));

/* ── Timeline dots animate on scroll ── */
const dotObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      dotObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.timeline-item').forEach(el => dotObserver.observe(el));

/* ══════════════════════════════════════════
   BACK TO TOP
══════════════════════════════════════════ */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ══════════════════════════════════════════
   CONTACT FORM — client-side validation
══════════════════════════════════════════ */
const form       = document.getElementById('contact-form');
const successMsg = form.querySelector('.form-success');

function showError(input, msg) {
  input.classList.add('invalid');
  const err = input.closest('.form-group').querySelector('.field-error');
  if (err) err.textContent = msg;
}
function clearError(input) {
  input.classList.remove('invalid');
  const err = input.closest('.form-group').querySelector('.field-error');
  if (err) err.textContent = '';
}
function validateEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

form.querySelectorAll('input, textarea').forEach(el => {
  el.addEventListener('input', () => clearError(el));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  successMsg.textContent = '';

  const name    = form.querySelector('#name');
  const email   = form.querySelector('#email');
  const message = form.querySelector('#message');
  let valid = true;

  if (!name.value.trim()) { showError(name, 'Name is required.'); valid = false; }
  if (!validateEmail(email.value.trim())) { showError(email, 'Please enter a valid email address.'); valid = false; }
  if (!message.value.trim()) { showError(message, 'Message cannot be empty.'); valid = false; }
  if (!valid) return;

  const submitBtn = form.querySelector('[type="submit"]');
  submitBtn.classList.add('loading');
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
    form.reset();
    successMsg.textContent = "✅ Message sent! I'll get back to you soon.";
    setTimeout(() => (successMsg.textContent = ''), 5000);
  }, 1800);
});

/* ══════════════════════════════════════════
   ADVANCED ANIMATIONS — JS
══════════════════════════════════════════ */

/* ── 1. Custom cursor trail ── */
const dot  = document.createElement('div');
const ring = document.createElement('div');
dot.className  = 'cursor-dot';
ring.className = 'cursor-ring';
document.body.appendChild(dot);
document.body.appendChild(ring);

let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animCursor() {
  // dot snaps fast
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
  // ring lags behind
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
})();

// hide native cursor on desktop
if (window.matchMedia('(pointer:fine)').matches) {
  document.body.style.cursor = 'none';
  document.querySelectorAll('a, button, input, textarea, [role="button"]').forEach(el => {
    el.style.cursor = 'none';
  });
}

/* ── 2. Particle canvas background (hero) ── */
(function initParticles() {
  const canvas = document.createElement('canvas');
  canvas.id = 'particle-canvas';
  Object.assign(canvas.style, {
    position: 'absolute', inset: '0',
    width: '100%', height: '100%',
    pointerEvents: 'none', zIndex: '0',
    opacity: '.55'
  });
  const hero = document.getElementById('hero');
  hero.style.position = 'relative';
  hero.insertBefore(canvas, hero.firstChild);

  const ctx = canvas.getContext('2d');
  const COLORS = ['#3b82f6', '#60a5fa', '#38bdf8', '#93c5fd'];
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < 55; i++) {
    particles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + .4,
      dx: (Math.random() - .5) * .4,
      dy: (Math.random() - .5) * .4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * .5 + .15
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    });
    // draw connecting lines between close particles
    ctx.globalAlpha = 1;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(59,130,246,${.12 * (1 - dist/100)})`;
          ctx.lineWidth = .6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
})();

/* ── 3. Magnetic buttons ── */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r   = btn.getBoundingClientRect();
    const dx  = e.clientX - (r.left + r.width  / 2);
    const dy  = e.clientY - (r.top  + r.height / 2);
    btn.style.transform = `translate(${dx * .22}px, ${dy * .22}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform .4s cubic-bezier(.34,1.56,.64,1), box-shadow .28s ease, background .28s ease';
  });
  btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'transform .1s ease, box-shadow .28s ease';
  });
});


/* ── 5. Page-load reveal ── */
document.body.style.opacity = '0';
document.body.style.transition = 'opacity .5s ease';
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

/* ── 6. Smooth active-section highlight on scroll ── */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  document.querySelectorAll('section[id]').forEach(sec => {
    const top    = sec.offsetTop - 120;
    const bottom = top + sec.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${sec.id}`);
      });
    }
  });
}, { passive: true });

/* ── 7. Hover glow follow on bento cards ── */
document.querySelectorAll('.bento-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const x  = ((e.clientX - r.left) / r.width)  * 100;
    const y  = ((e.clientY - r.top)  / r.height) * 100;
    card.style.setProperty('--mouse-x', x + '%');
    card.style.setProperty('--mouse-y', y + '%');
  });
});