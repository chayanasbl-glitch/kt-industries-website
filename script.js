// ─── NAVBAR SCROLL ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ─── SMOOTH ACTIVE NAV ───
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

// ─── SCROLL REVEAL ───
const revealEls = document.querySelectorAll(
  '.product-card, .why-card, .testi-card, .step, .about-pillar, .pillar, .contact-item'
);
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }, (e.target.dataset.delay || 0));
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  el.dataset.delay = (i % 4) * 80;
  revealObserver.observe(el);
});

// ─── COUNTER ANIMATION ───
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target.toLocaleString() + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString() + suffix;
    }
  }, 16);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const nums = e.target.querySelectorAll('.stat-num');
      nums[0] && animateCounter(nums[0], 30000, '+');
      nums[2] && (nums[2].textContent = '4.8★');
      if (nums[1]) {
        let c = 0;
        const t = setInterval(() => {
          c += 5;
          nums[1].textContent = c + '+';
          if (c >= 500) clearInterval(t);
        }, 16);
      }
      statsObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ─── LEAD FORM ───
// Replace this URL after deploying the backend to Render.com
const API_URL = 'https://kt-industries-backend.onrender.com/api/leads';

const leadForm = document.getElementById('leadForm');
const formSuccess = document.getElementById('formSuccess');

leadForm.addEventListener('submit', async e => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const product = document.getElementById('product').value;

  if (!name) { showError('name', 'Please enter your name'); return; }
  if (!phone || phone.length < 10) { showError('phone', 'Please enter a valid phone number'); return; }
  if (!product) { showError('product', 'Please select a product'); return; }

  clearErrors();

  const btn = leadForm.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.querySelector('.btn-text').textContent = 'Sending...';

  const payload = {
    name,
    phone,
    email: document.getElementById('email').value.trim(),
    company: document.getElementById('company').value.trim(),
    product,
    quantity: document.getElementById('quantity').value.trim(),
    message: document.getElementById('message').value.trim(),
  };

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error('Server error');

    leadForm.style.display = 'none';
    formSuccess.style.display = 'block';
  } catch (err) {
    btn.disabled = false;
    btn.querySelector('.btn-text').textContent = 'Send My Quote Request';
    const errorDiv = document.createElement('p');
    errorDiv.style.cssText = 'color:#EF4444;text-align:center;font-size:14px;margin-top:12px;';
    errorDiv.textContent = 'Something went wrong. Please call us directly at 0755 491 5944.';
    leadForm.appendChild(errorDiv);
    setTimeout(() => errorDiv.remove(), 5000);
  }
});

function showError(fieldId, msg) {
  clearErrors();
  const field = document.getElementById(fieldId);
  field.style.borderColor = '#EF4444';
  field.style.boxShadow = '0 0 0 4px rgba(239,68,68,.1)';
  const err = document.createElement('span');
  err.className = 'field-error';
  err.style.cssText = 'font-size:12px;color:#EF4444;display:block;margin-top:4px;';
  err.textContent = msg;
  field.parentNode.appendChild(err);
  field.focus();
}

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(e => e.remove());
  document.querySelectorAll('.form-group input, .form-group select').forEach(el => {
    el.style.borderColor = '';
    el.style.boxShadow = '';
  });
}

// ─── PARALLAX HERO ───
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-content');
  if (hero && window.scrollY < window.innerHeight) {
    hero.style.transform = `translateY(${window.scrollY * 0.2}px)`;
    hero.style.opacity = 1 - (window.scrollY / window.innerHeight) * 1.2;
  }
});

// ─── NAVBAR ACTIVE STYLE ───
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: #FF8040 !important; }`;
document.head.appendChild(style);
