'use strict';

//PAGE LOADER 
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }, 350);
});

// Prevent flash before load
document.body.style.overflow = 'hidden';

// NAVBAR
const navbar = document.getElementById('navbar');
const scrollProgress = document.querySelector('.scroll-progress');
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

let lastScrollY = 0;

function updateNavbar() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrollY / docHeight : 0;

  if (navbar) {
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('transparent');
    }
  }

  if (scrollProgress) {
    scrollProgress.style.transform = `scaleX(${progress})`;
  }

  lastScrollY = scrollY;
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

// Set active nav link
function setActiveNavLink() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(current)) {
      link.classList.add('active');
    }
  });
}
setActiveNavLink();

// Hamburger
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    if (mobileNav) {
      mobileNav.classList.toggle('open');
    }
    document.body.style.overflow = mobileNav?.classList.contains('open') ? 'hidden' : '';
  });
}

// Close mobile nav on link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('active');
    mobileNav?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// SCROLL REVEAL (IntersectionObserver)
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -60px 0px'
});

function initReveal() {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger').forEach(el => {
    revealObserver.observe(el);
  });
}
initReveal();

// ANIMATED COUNTERS
function animateCounter(el, target, duration = 2000, suffix = '') {
  const start = performance.now();
  const startVal = 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // cubic ease out
    const current = Math.round(startVal + (target - startVal) * eased);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, 2200, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// RIPPLE EFFECT
function addRipple(e) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple-element';
  ripple.style.left = (e.clientX - rect.left) + 'px';
  ripple.style.top = (e.clientY - rect.top) + 'px';
  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

function initRipple() {
  document.querySelectorAll('.btn--primary, .btn--outline').forEach(btn => {
    btn.classList.add('ripple-container');
    btn.addEventListener('click', addRipple);
  });
}
initRipple();

// TOAST NOTIFICATIONS
const toastContainer = document.querySelector('.toast-container');

function showToast(message, type = 'info', duration = 3500) {
  if (!toastContainer) return;

  const icons = {
    success: '<svg class="icon-svg icon-svg--md" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    error:   '<svg class="icon-svg icon-svg--md" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>',
    info:    '<svg class="icon-svg icon-svg--md" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    warning: '<svg class="icon-svg icon-svg--md" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
  };
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('dismissing');
    toast.addEventListener('animationend', () => toast.remove());
  }, duration);
}

window.showToast = showToast;

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// PARALLAX (lightweight)
const parallaxEls = document.querySelectorAll('[data-parallax]');
if (parallaxEls.length > 0) {
  function updateParallax() {
    const scrollY = window.scrollY;
    parallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const offset = (window.innerHeight / 2 - centerY) * speed;
      el.style.transform = `translateY(${offset}px)`;
    });
  }
  window.addEventListener('scroll', updateParallax, { passive: true });
  updateParallax();
}

// MOUSE GLOW
const glowEl = document.querySelector('.mouse-glow');
if (glowEl) {
  document.addEventListener('mousemove', e => {
    glowEl.style.left = e.clientX + 'px';
    glowEl.style.top = e.clientY + 'px';
  });
}

// PAGE TRANSITIONS
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;

  link.addEventListener('click', e => {
    e.preventDefault();
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    setTimeout(() => { window.location.href = href; }, 300);
  });
});

window.addEventListener('pageshow', () => {
  document.body.style.opacity = '1';
  document.body.style.transition = 'opacity 0.4s ease';
});

// ACCORDION
document.querySelectorAll('.accordion-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.accordion-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item.open').forEach(el => el.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// FAVORITE BUTTON
document.querySelectorAll('.menu-card-favorite').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    btn.classList.toggle('liked');
    const isLiked = btn.classList.contains('liked');
    btn.setAttribute('aria-label', isLiked ? 'Remove from favorites' : 'Add to favorites');
    btn.setAttribute('aria-pressed', String(isLiked));
    if (isLiked) showToast('Added to favorites', 'success', 2500);
  });
});

// NEWSLETTER SIGN-UP
document.querySelectorAll('.footer-newsletter').forEach(box => {
  const input = box.querySelector('input[type="email"]');
  const btn = box.querySelector('button');
  const submitNewsletter = () => {
    const email = input?.value.trim() || '';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    input.value = '';
    showToast('Thank you for subscribing to Aurelia updates', 'success');
  };
  btn?.addEventListener('click', submitNewsletter);
  input?.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); submitNewsletter(); }
  });
});

// LAZY LOADING IMAGES
if ('IntersectionObserver' in window) {
  const lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        lazyObserver.unobserve(img);
      }
    });
  }, { rootMargin: '200px 0px' });

  document.querySelectorAll('img[data-src]').forEach(img => lazyObserver.observe(img));
}

// KEYBOARD NAVIGATION
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open, .cart-overlay.open, .lightbox-overlay.open, .confirm-overlay.open').forEach(el => {
      el.classList.remove('open');
    });
    document.querySelectorAll('.cart-drawer.open').forEach(el => el.classList.remove('open'));
    document.body.style.overflow = '';
  }
});

// MARQUEE
document.querySelectorAll('.marquee-track').forEach(track => {
  const clone = track.cloneNode(true);
  track.parentElement.appendChild(clone);
});
