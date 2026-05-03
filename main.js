// ============================================
// SNT EVENTS — PAGE FEATURES JS
// ============================================
// NOTE: Preloader, nav scroll, hamburger menu are
// now handled in layout.js (runs synchronously).
// This file handles page-content features only.

document.addEventListener('DOMContentLoaded', () => {

  // ---- SCROLL REVEAL ----
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ---- ANIMATED COUNTERS ----
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const start    = performance.now();
    const update   = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounter(e.target); counterObserver.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

  // ---- FAQ ACCORDION ----
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item   = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ---- MODALS ----
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = document.getElementById(btn.dataset.modal);
      if (modal) modal.classList.add('open');
    });
  });
  document.querySelectorAll('.modal-close').forEach(el => {
    el.addEventListener('click', () => el.closest('.modal-overlay')?.classList.remove('open'));
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });

  // ---- FILTER TABS ----
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const group = tab.closest('.filter-tabs');
      group.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      document.querySelectorAll('[data-category]').forEach(c => {
        c.style.display = (!filter || filter === 'all' || c.dataset.category === filter) ? '' : 'none';
      });
    });
  });

  // ---- TESTIMONIAL SLIDER ----
  document.querySelectorAll('.testimonial-slider').forEach(slider => {
    let idx    = 0;
    const slides = slider.querySelectorAll('.testimonial-slide');
    const dots   = slider.parentElement?.querySelectorAll('.slider-dot');
    if (!slides.length) return;
    const show = (i) => {
      slides.forEach((s, j) => {
        s.style.opacity   = j === i ? '1' : '0';
        s.style.transform = j === i ? 'translateX(0)' : 'translateX(24px)';
      });
      dots?.forEach((d, j) => d.classList.toggle('active', j === i));
    };
    show(0);
    setInterval(() => { idx = (idx + 1) % slides.length; show(idx); }, 4500);
    dots?.forEach((d, j) => d.addEventListener('click', () => { idx = j; show(j); }));
  });

  // ---- COUNTDOWN TIMER ----
  document.querySelectorAll('.countdown[data-target-date]').forEach(el => {
    const target = new Date(el.dataset.targetDate).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) { el.innerHTML = '<span style="color:var(--gold)">Event Started</span>'; return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      el.innerHTML = `
        <div class="countdown-unit"><span class="countdown-num">${String(d).padStart(2,'0')}</span><span class="countdown-label">Days</span></div>
        <div class="countdown-unit"><span class="countdown-num">${String(h).padStart(2,'0')}</span><span class="countdown-label">Hours</span></div>
        <div class="countdown-unit"><span class="countdown-num">${String(m).padStart(2,'0')}</span><span class="countdown-label">Mins</span></div>
        <div class="countdown-unit"><span class="countdown-num">${String(s).padStart(2,'0')}</span><span class="countdown-label">Secs</span></div>
      `;
    };
    tick();
    setInterval(tick, 1000);
  });

  // ---- LAZY IMAGES ----
  const imgObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.src = e.target.dataset.src;
        e.target.removeAttribute('data-src');
        imgObserver.unobserve(e.target);
      }
    });
  });
  document.querySelectorAll('img[data-src]').forEach(img => imgObserver.observe(img));

  // ---- FORM SUBMIT FEEDBACK ----
  document.querySelectorAll('form.snt-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn  = form.querySelector('button[type=submit]');
      const orig = btn.innerHTML;
      btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
      btn.disabled  = true;
      setTimeout(() => {
        btn.innerHTML        = 'Sent Successfully <i class="fa-solid fa-circle-check"></i>';
        btn.style.background  = '#22c55e';
        btn.style.borderColor = '#22c55e';
        setTimeout(() => {
          btn.innerHTML        = orig;
          btn.style.background  = '';
          btn.style.borderColor = '';
          btn.disabled          = false;
          form.reset();
        }, 3000);
      }, 1400);
    });
  });

});