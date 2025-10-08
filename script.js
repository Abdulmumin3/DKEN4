// script.js
// Combined interactions + counter (from counter.js)
// Safe initialization: checks for the existence of DOM elements before using them.

(function () {
  'use strict';

  /* -------------------------
     Counter (from counter.js)
     Automatically initializes if an element with id="counter" exists
     ------------------------- */
  function setupCounter(element) {
    let counter = 0;
    const setCounter = (count) => {
      counter = count;
      element.innerHTML = `count is ${counter}`;
    };
    element.addEventListener('click', () => setCounter(counter + 1));
    setCounter(0);
  }

  // Auto-init counter if an element with id="counter" exists
  const counterEl = document.getElementById('counter');
  if (counterEl) {
    setupCounter(counterEl);
  }

    /* -------------------------
   Countdown Timer
   ------------------------- */
function initializeCountdown(targetDateStr) {
  const countdownElements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };

  const targetDate = new Date(targetDateStr).getTime();

  if (isNaN(targetDate)) {
    console.error("Invalid target date for countdown.");
    return;
  }

  const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      Object.values(countdownElements).forEach(el => el.textContent = "00");
      clearInterval(timer);
      return;
    }

    countdownElements.days.textContent = Math.floor(distance / (1000 * 60 * 60 * 24));
    countdownElements.hours.textContent = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    countdownElements.minutes.textContent = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    countdownElements.seconds.textContent = Math.floor((distance % (1000 * 60)) / 1000);
  };

  const timer = setInterval(updateCountdown, 1000);
  updateCountdown(); // Run immediately on load
}

// Example: Launch date (set to your desired date/time)
initializeCountdown("2025-10-31T00:00:00");

  /* -------------------------
     Mobile menu toggle
     ------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking outside (guarded)
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  if (mobileNavLinks && mobileNavLinks.length) {
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (mobileMenu) mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  
  /* -------------------------
     Scroll / Nav highlighting / Navbar background
     ------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    // nav highlight
    let current = '';
    if (sections && sections.length) {
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        // section.clientHeight intentionally referenced if needed in future
        if (window.pageYOffset >= sectionTop - 100) {
          current = section.getAttribute('id');
        }
      });
    }

    if (navLinks && navLinks.length) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href') || '';
        if (href.slice(1) === current) link.classList.add('active');
      });
    }

    // navbar background
    if (navbar) {
      navbar.style.background = window.scrollY > 50 ? 'rgba(26,26,26,0.98)' : 'rgba(26,26,26,0.95)';
    }
  });

  /* -------------------------
     CTA button handler
     ------------------------- */
  const cta = document.querySelector('.cta-button');
  if (cta) {
    cta.addEventListener('click', () => {
      // Replace with wallet connect or other action if needed
      alert('Welcome to the Dead Kenny community! 👻');
    });
  }

  /* -------------------------
     Image fade-in on load
     ------------------------- */
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function () {
      this.style.opacity = '1';
    });
    // apply initial styles (safe)
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.5s ease';
  });

  /* -------------------------
     Token card hover effects
     ------------------------- */
  document.querySelectorAll('.token-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
      const icon = this.querySelector('.token-icon');
      if (icon) {
        icon.style.transform = 'scale(1.2) rotate(10deg)';
        icon.style.transition = 'transform 0.3s ease';
      }
    });

    card.addEventListener('mouseleave', function () {
      const icon = this.querySelector('.token-icon');
      if (icon) {
        icon.style.transform = 'scale(1) rotate(0deg)';
      }
    });
  });

  /* -------------------------
     Konami code easter egg
     ------------------------- */
  let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
          document.body.style.animation = '';
        }, 5000);
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  // Inject small helper styles (rainbow + active nav)
  const helperStyle = document.createElement('style');
  helperStyle.textContent = `
    @keyframes rainbow { 0% { filter: hue-rotate(0deg); } 100% { filter: hue-rotate(360deg); } }
    .nav-link.active { color: var(--primary-orange); }
    .nav-link.active::after { width: 100%; }
  `;
  document.head.appendChild(helperStyle);

})();
