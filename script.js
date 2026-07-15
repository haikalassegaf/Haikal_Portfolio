// ============================================
// Marquee: duplicate content so the loop is seamless
// ============================================
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.innerHTML += marqueeTrack.innerHTML;
}

// ============================================
// Scroll reveal
// ============================================
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item) => revealObserver.observe(item));

// ============================================
// Mobile nav toggle
// ============================================
const burger = document.querySelector('.nav-burger');
const navLinks = document.querySelector('.nav-links');

if (burger && navLinks) {
  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('nav-links--open');
    burger.textContent = isOpen ? '✕' : '☰';
  });
}

// ============================================
// Contact form (demo only — no backend wired up)
// ============================================
const form = document.querySelector('.contact-form');
const formStatus = document.querySelector('.form-status');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = 'Message sent — I\'ll get back to you soon.';
    form.reset();
  });
}
