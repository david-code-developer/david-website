document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-navigation');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.primary-nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (toggle.offsetParent !== null && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });

  // Click outside to close
  document.addEventListener('click', function (e) {
    if (!nav.classList.contains('open')) return;
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
});

// Reviews carousel controls
document.addEventListener('DOMContentLoaded', function () {
  const track = document.querySelector('.reviews-track');
  const prev = document.querySelector('.reviews-prev');
  const next = document.querySelector('.reviews-next');
  if (!track || !prev || !next) return;

  const cardWidth = () => track.querySelector('.review-card')?.getBoundingClientRect().width || 320;

  prev.addEventListener('click', function () {
    track.scrollBy({ left: -Math.round(cardWidth() + 16), behavior: 'smooth' });
  });
  next.addEventListener('click', function () {
    track.scrollBy({ left: Math.round(cardWidth() + 16), behavior: 'smooth' });
  });

  // Keyboard navigation when track is focused
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { track.scrollBy({ left: Math.round(cardWidth() + 16), behavior: 'smooth' }); }
    if (e.key === 'ArrowLeft') { track.scrollBy({ left: -Math.round(cardWidth() + 16), behavior: 'smooth' }); }
  });

  // Autoplay with pause on hover/focus
  let autoplay = null;
  const startAutoplay = () => { autoplay = setInterval(() => next.click(), 5000); };
  const stopAutoplay = () => { if (autoplay) { clearInterval(autoplay); autoplay = null; } };
  startAutoplay();

  [track, prev, next].forEach(el => {
    el.addEventListener('mouseenter', stopAutoplay);
    el.addEventListener('mouseleave', startAutoplay);
    el.addEventListener('focusin', stopAutoplay);
    el.addEventListener('focusout', startAutoplay);
  });
});

// Form validation and feedback
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  function showFeedback(message, type='success'){
    feedback.textContent = message;
    feedback.classList.remove('visually-hidden','success','error');
    feedback.classList.add(type);
    feedback.classList.remove('visually-hidden');
  }

  function validateEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    if (!name){ showFeedback('Please enter your name.', 'error'); form.querySelector('[name="name"]').focus(); return; }
    if (!validateEmail(email)){ showFeedback('Please enter a valid email address.', 'error'); form.querySelector('[name="email"]').focus(); return; }
    if (message.length < 10){ showFeedback('Message is too short. Please provide more details.', 'error'); form.querySelector('[name="message"]').focus(); return; }

    // Simulate successful submission
    showFeedback('Thanks — your message has been sent. We will contact you soon.', 'success');
    form.reset();
  });
});

// Scroll-reveal animations
document.addEventListener('DOMContentLoaded', function () {
  const selectors = ['.hero-copy', '.intro-item', '.course-card', '.teacher-card', '.review-card', '.schedule-table', '.contact-form-card', '.map-placeholder', '.site-footer'];
  const elements = document.querySelectorAll(selectors.join(','));
  elements.forEach(el => el.classList.add('reveal'));

  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('show'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.15 });

  elements.forEach(el => obs.observe(el));
});

