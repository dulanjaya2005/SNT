// ============================================
// SNT EVENTS — SHARED LAYOUT COMPONENTS
// ============================================

(function () {
  const PATH = window.SNT_PATH || '';

  const navHTML = `
  <div id="preloader">
    <div class="preloader-logo">SNT <span>Events</span></div>
    <div class="preloader-bar"></div>
  </div>

  <nav>
    <a href="${PATH}index.html" class="nav-logo">SNT <span>Events</span></a>
    <ul class="nav-links">
      <li><a href="${PATH}index.html">Home</a></li>
      <li><a href="${PATH}services.html">Services</a></li>
      <li><a href="${PATH}portfolio.html">Portfolio</a></li>
      <li><a href="${PATH}blog.html">Blog</a></li>
      <li><a href="${PATH}contact.html">Contact</a></li>
      <li><a href="${PATH}tickets.html" class="nav-cta">Buy Tickets</a></li>
    </ul>
    <button class="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="mobile-menu" style="display:none;">
    <button class="mobile-menu-close"><i class="fa-solid fa-xmark"></i></button>
    <a href="${PATH}index.html">Home</a>
    <a href="${PATH}services.html">Services</a>
    <a href="${PATH}corporate.html">Corporate</a>
    <a href="${PATH}concerts.html">Concerts</a>
    <a href="${PATH}artists.html">Artists</a>
    <a href="${PATH}portfolio.html">Portfolio</a>
    <a href="${PATH}tickets.html">Tickets</a>
    <a href="${PATH}blog.html">Blog</a>
    <a href="${PATH}contact.html">Contact</a>
  </div>

  <a href="https://wa.me/94705542542" class="whatsapp-float" target="_blank" aria-label="WhatsApp">
    <i class="fa-brands fa-whatsapp"></i>
  </a>
  `;

  const footerHTML = `
  <footer>
    <div class="container">
      <div class="footer-top">
        <div>
          <a href="${PATH}index.html" class="footer-logo">SNT <span>Events</span></a>
          <p class="footer-desc">Sri Lanka's most trusted premium event management company. From intimate corporate gatherings to spectacular concerts, we craft unforgettable experiences.</p>
          <div class="footer-social">
            <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
            <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <h5>Services</h5>
          <ul>
            <li><a href="${PATH}corporate.html">Corporate Events</a></li>
            <li><a href="${PATH}concerts.html">Concerts</a></li>
            <li><a href="${PATH}artists.html">Artist Management</a></li>
            <li><a href="${PATH}tickets.html">Ticket Sales</a></li>
            <li><a href="${PATH}portfolio.html">Portfolio</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Company</h5>
          <ul>
            <li><a href="${PATH}blog.html">Blog</a></li>
            <li><a href="${PATH}contact.html">Contact Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
        <div class="footer-col footer-newsletter">
          <h5>Newsletter</h5>
          <p style="font-size:0.85rem;margin-bottom:0.5rem;">Get exclusive event updates and early ticket access.</p>
          <form onsubmit="return false;">
            <input type="email" placeholder="Your email address">
            <button type="submit">Join</button>
          </form>
          <p style="font-size:0.78rem;color:rgba(255,255,255,0.35);margin-top:0.75rem;">No spam, unsubscribe anytime.</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 SNT Events. All rights reserved.</span>
        <span>Designed with precision for extraordinary experiences.</span>
      </div>
    </div>
  </footer>
  `;

  // Inject nav + footer into DOM immediately (synchronous, no waiting)
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  // Load Font Awesome if not already loaded
  if (!document.querySelector('link[href*="fontawesome"]')) {
    const fa = document.createElement('link');
    fa.rel = 'stylesheet';
    fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css';
    document.head.appendChild(fa);
  }

  // ============================================================
  // INIT ALL INTERACTIVE COMPONENTS RIGHT HERE
  // layout.js runs synchronously inside <body> — at this point
  // the nav/menu HTML is already in the DOM, so we can safely
  // attach all event listeners without waiting for DOMContentLoaded.
  // ============================================================

  // ---- PRELOADER ----
  // Hide after bar animation (2.2s) AND page load, whichever is last.
  // Hard 5s fallback so it never gets stuck (e.g. slow QR API on tickets page).
  const preloader = document.getElementById('preloader');
  if (preloader) {
    let barDone = false;
    let pageLoaded = false;
    const tryHide = () => { if (barDone && pageLoaded) preloader.classList.add('hidden'); };

    setTimeout(() => { barDone = true; tryHide(); }, 2200);

    if (document.readyState === 'complete') {
      pageLoaded = true;
    } else {
      window.addEventListener('load', () => { pageLoaded = true; tryHide(); });
    }
    // Safety fallback — never stuck longer than 5s
    setTimeout(() => { pageLoaded = true; tryHide(); }, 5000);
  }

  // ---- NAV SCROLL ----
  const nav = document.querySelector('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // ---- HAMBURGER / MOBILE MENU ----
  const hamburger   = document.querySelector('.hamburger');
  const mobileMenu  = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-menu-close');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.style.display = 'flex';
      // Double rAF: wait for display:flex to paint, THEN add .open so transition plays
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          mobileMenu.classList.add('open');
        });
      });
      document.body.style.overflow = 'hidden';
    });

    const closeMenu = () => {
      mobileMenu.classList.remove('open');
      setTimeout(() => { mobileMenu.style.display = 'none'; }, 400);
      document.body.style.overflow = '';
    };

    if (mobileClose) mobileClose.addEventListener('click', closeMenu);
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    // Tap on backdrop closes menu
    mobileMenu.addEventListener('click', (e) => { if (e.target === mobileMenu) closeMenu(); });
  }

  // ---- ACTIVE NAV LINK ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === currentPage || href.endsWith('/' + currentPage)) {
      a.style.color = 'var(--gold)';
    }
  });

})();