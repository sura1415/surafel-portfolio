/**
 * SURAFEL BIRHANU PORTFOLIO — MAIN JAVASCRIPT
 * Features: Loader, Particles, Navbar, Typed text, Scroll reveal,
 *           Skills animation, Stats counter, Portfolio filter,
 *           Modal, Testimonials slider, Contact form, Dark/Light mode,
 *           Back-to-top button.
 */

/* ============================================================
   1. LOADER — animated logo with progress bar
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const bar    = document.getElementById('loader-bar');

  // Animate progress bar from 0 → 100% over ~1s
  let progress = 3;
  const tick = setInterval(() => {
    progress += Math.random() * 18 + 8;   // random increments feel natural
    if (progress >= 100) {
      progress = 100;
      clearInterval(tick);
    }
    bar.style.width = progress + '%';
  }, 80);

  // Hide loader after bar completes + short pause
  setTimeout(() => {
    loader.classList.add('hidden');
    // Stagger-reveal hero elements
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 150);
    });
  }, 1300);
});

/* ============================================================
   2. PARTICLES CANVAS
   ============================================================ */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  function createParticle() {
    return {
      x:     randomBetween(0, W),
      y:     randomBetween(0, H),
      r:     randomBetween(1, 2.5),
      dx:    randomBetween(-0.3, 0.3),
      dy:    randomBetween(-0.5, -0.1),
      alpha: randomBetween(0.2, 0.7),
    };
  }

  for (let i = 0; i < 90; i++) particles.push(createParticle());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const color  = isDark ? '180,160,255' : '100,60,200';

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${p.alpha})`;
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      // Reset when off-screen
      if (p.y < -5) { p.y = H + 5; p.x = randomBetween(0, W); }
      if (p.x < -5) p.x = W + 5;
      if (p.x > W + 5) p.x = -5;
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ============================================================
   3. NAVBAR — sticky + active link + hamburger
   ============================================================ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const links     = document.querySelectorAll('.nav-link');

  // Sticky shadow
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    // Prevent body scroll while menu is open on mobile
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu on link click (mobile tap)
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close menu when tapping outside (mobile)
  document.addEventListener('click', e => {
    if (
      navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Active link based on scroll position
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }
})();

/* ============================================================
   4. DARK / LIGHT MODE TOGGLE
   ============================================================ */
(function initTheme() {
  const btn  = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const html = document.documentElement;

  // Load saved preference
  const saved = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', saved);
  icon.className = saved === 'dark' ? 'bx bx-moon' : 'bx bx-sun';

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    icon.className = next === 'dark' ? 'bx bx-moon' : 'bx bx-sun';
    localStorage.setItem('theme', next);
  });
})();

/* ============================================================
   5. TYPED TEXT ANIMATION
   ============================================================ */
(function initTyped() {
  const el     = document.getElementById('typed-text');
  const titles = [
    'Computer Science Student',
    'Frontend Developer',
    'UI/UX Designer',
    'Photographer',
    'Graphics Designer',
    'Dish Expert',
  ];
  let titleIdx = 0;
  let charIdx  = 0;
  let deleting = false;
  let pause    = false;

  function type() {
    if (pause) return;
    const current = titles[titleIdx];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        pause = true;
        setTimeout(() => { pause = false; deleting = true; }, 1800);
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting  = false;
        titleIdx  = (titleIdx + 1) % titles.length;
      }
    }
    setTimeout(type, deleting ? 50 : 90);
  }
  type();
})();

/* ============================================================
   6. SCROLL REVEAL
   ============================================================ */
(function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings
          const siblings = entry.target.parentElement.querySelectorAll('.reveal');
          siblings.forEach((el, idx) => {
            setTimeout(() => el.classList.add('visible'), idx * 100);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ============================================================
   7. SKILL BARS ANIMATION
   ============================================================ */
(function initSkillBars() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target.querySelector('.skill-bar');
          if (bar) bar.style.width = bar.dataset.width + '%';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));
})();

/* ============================================================
   8. STATS COUNTER ANIMATION
   ============================================================ */
(function initCounters() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el     = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const dur    = 1800;
          const step   = Math.ceil(dur / target);
          let current  = 0;

          const timer = setInterval(() => {
            current++;
            el.textContent = current + (target > 10 ? '+' : '');
            if (current >= target) {
              el.textContent = target + '+';
              clearInterval(timer);
            }
          }, step);

          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll('.stat-number').forEach(el => observer.observe(el));
})();

/* ============================================================
   9. PORTFOLIO FILTER + MODAL
   ============================================================ */
(function initPortfolio() {
  // Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items      = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  // Modal
  const overlay    = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalCat   = document.getElementById('modal-cat');
  const modalDesc  = document.getElementById('modal-desc');
  const modalImgWrap = document.getElementById('modal-img-wrap');

  document.querySelectorAll('.portfolio-preview-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modalTitle.textContent = btn.dataset.title;
      modalCat.textContent   = btn.dataset.cat;
      modalDesc.textContent  = btn.dataset.desc;

      // Show real image if available, otherwise icon placeholder
      if (btn.dataset.img) {
        modalImgWrap.innerHTML = `<img src="${btn.dataset.img}" alt="${btn.dataset.title}" class="modal-real-img" loading="lazy" />`;
      } else {
        modalImgWrap.innerHTML = `<div class="modal-img-placeholder"><i class='bx bx-image'></i></div>`;
      }

      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();

/* ============================================================
   10. TESTIMONIALS SLIDER
   ============================================================ */
(function initTestimonials() {
  const track    = document.getElementById('testimonials-track');
  const dotsWrap = document.getElementById('testimonial-dots');
  const prevBtn  = document.getElementById('prev-btn');
  const nextBtn  = document.getElementById('next-btn');

  if (!track) return;

  const cards    = track.querySelectorAll('.testimonial-card');
  const total    = cards.length;
  let current    = 0;
  let autoTimer;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + total) % total;
    // On mobile show 1 card, on desktop show 2
    const perView = window.innerWidth <= 768 ? 1 : 2;
    const offset  = current * (100 / perView);
    track.style.transform = `translateX(-${offset}%)`;
    dotsWrap.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4500);
  }
  resetAuto();
  window.addEventListener('resize', () => goTo(current));
})();

/* ============================================================
   11. CONTACT FORM VALIDATION
   ============================================================ */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  function validate(id, errorId, check, msg) {
    const val = document.getElementById(id).value.trim();
    const err = document.getElementById(errorId);
    if (!check(val)) { err.textContent = msg; return false; }
    err.textContent = '';
    return true;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const ok = [
      validate('form-name',    'name-error',    v => v.length >= 2,      'Name must be at least 2 characters.'),
      validate('form-email',   'email-error',   v => emailRe.test(v),    'Please enter a valid email address.'),
      validate('form-subject', 'subject-error', v => v.length >= 3,      'Subject must be at least 3 characters.'),
      validate('form-message', 'message-error', v => v.length >= 10,     'Message must be at least 10 characters.'),
    ].every(Boolean);

    if (ok) {
      // Simulate send (replace with real backend / EmailJS)
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        form.reset();
        success.classList.add('show');
        btn.innerHTML = '<i class="bx bx-send"></i> Send Message';
        btn.disabled = false;
        setTimeout(() => success.classList.remove('show'), 5000);
      }, 1500);
    }
  });

  // Live validation clear
  ['form-name','form-email','form-subject','form-message'].forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
      const errId = id.replace('form-', '') + '-error';
      const errEl = document.getElementById(errId);
      if (errEl) errEl.textContent = '';
    });
  });
})();

/* ============================================================
   12. BACK TO TOP BUTTON
   ============================================================ */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   13. FOOTER YEAR
   ============================================================ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============================================================
   14. SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70; // navbar height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ============================================================
   15. READING PROGRESS BAR
   ============================================================ */
(function initReadingProgress() {
  const bar = document.getElementById('reading-progress');
  window.addEventListener('scroll', () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width  = pct + '%';
  }, { passive: true });
})();

/* ============================================================
   16. CUSTOM CURSOR TRAIL
   ============================================================ */
(function initCursor() {
  // Only on non-touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth ring follow
  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  // Expand ring on hoverable elements
  const hoverables = 'a, button, .skill-card, .service-card, .portfolio-card, .stat-card, .testimonial-card';
  document.querySelectorAll(hoverables).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
})();

/* ============================================================
   17. TOAST NOTIFICATION SYSTEM
   ============================================================ */
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container');
  const icons = { success: 'bx-check-circle', info: 'bx-info-circle', warn: 'bx-error' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class='bx ${icons[type] || icons.info}'></i> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    toast.addEventListener('animationend', () => toast.remove());
  }, duration);
}

// Welcome toast after loader hides
setTimeout(() => showToast('Welcome to my portfolio! 👋', 'info', 4000), 1800);

/* ============================================================
   18. CARD TILT EFFECT (3D perspective on hover)
   ============================================================ */
(function initTilt() {
  const cards = document.querySelectorAll(
    '.skill-card, .service-card, .stat-card, .timeline-card'
  );

  cards.forEach(card => {
    card.classList.add('tilt-card');

    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -8;   // max ±8deg
      const rotateY = ((x - cx) / cx) *  8;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateZ(0)';
    });
  });
})();

/* ============================================================
   19. QUICK CONTACT FLOAT BUTTON
   ============================================================ */
(function initQuickContact() {
  const toggle = document.getElementById('qc-toggle');
  const menu   = document.getElementById('qc-menu');
  const icon   = document.getElementById('qc-icon');

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    icon.className = open ? 'bx bx-x' : 'bx bx-message-dots';
    if (open) showToast('Choose how to reach me!', 'info', 2500);
  });

  // Close when clicking outside
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      icon.className = 'bx bx-message-dots';
    }
  });
})();

/* ============================================================
   20. KEYBOARD SHORTCUTS
   ============================================================ */
(function initKeyboardShortcuts() {
  const overlay = document.getElementById('shortcuts-overlay');
  const closeBtn = document.getElementById('shortcuts-close');
  const hintBtn  = document.getElementById('shortcuts-hint');

  const sectionMap = {
    'h': '#home', 'a': '#about', 's': '#skills',
    'e': '#education', 'p': '#portfolio', 'c': '#contact'
  };

  function openPanel()  { overlay.classList.add('active');    document.body.style.overflow = 'hidden'; }
  function closePanel() { overlay.classList.remove('active'); document.body.style.overflow = ''; }

  document.addEventListener('keydown', e => {
    // Ignore when typing in inputs
    if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;

    const key = e.key.toLowerCase();

    if (key === '?') { openPanel(); return; }
    if (key === 'escape') { closePanel(); return; }

    // Navigation shortcuts
    if (sectionMap[key]) {
      const target = document.querySelector(sectionMap[key]);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top, behavior: 'smooth' });
        showToast(`Navigating to ${sectionMap[key].replace('#','')}`, 'info', 2000);
      }
      return;
    }

    // T = toggle theme
    if (key === 't') {
      document.getElementById('theme-toggle').click();
      const theme = document.documentElement.getAttribute('data-theme');
      showToast(`Switched to ${theme} mode`, 'success', 2000);
      return;
    }

    // Arrow up = back to top
    if (e.key === 'ArrowUp' && e.altKey) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  closeBtn.addEventListener('click', closePanel);
  if (hintBtn) hintBtn.addEventListener('click', openPanel);
  overlay.addEventListener('click', e => { if (e.target === overlay) closePanel(); });
})();

/* ============================================================
   21. ADVANCED SKILLS — Tab filter + new bar animation
   ============================================================ */
(function initAdvancedSkills() {

  /* ── Tab filter ── */
  const tabs       = document.querySelectorAll('.skills-tab');
  const categories = document.querySelectorAll('.skill-category');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const cat = tab.dataset.cat;
      categories.forEach(group => {
        if (cat === 'all' || group.dataset.group === cat) {
          group.classList.remove('hidden');
        } else {
          group.classList.add('hidden');
        }
      });

      // Re-trigger bar animations for newly visible cards
      animateVisibleBars();
    });
  });

  /* ── Animate scn-bar on scroll into view ── */
  function animateVisibleBars() {
    document.querySelectorAll('.skill-card-new:not(.animated)').forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        const bar = card.querySelector('.scn-bar');
        if (bar) {
          bar.style.width = card.dataset.width + '%';
          card.classList.add('animated');
        }
      }
    });
  }

  // IntersectionObserver for initial load
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.scn-bar');
        if (bar) {
          bar.style.width = entry.target.dataset.width + '%';
          entry.target.classList.add('animated');
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('.skill-card-new').forEach(card => observer.observe(card));

  // Also run on scroll (for tab-switched cards)
  window.addEventListener('scroll', animateVisibleBars, { passive: true });

})();
