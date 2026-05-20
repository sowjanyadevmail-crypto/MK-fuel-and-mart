// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// ===== HIGHLIGHT CURRENT DAY IN HOURS =====
const dayMap = ['sun','mon','tue','wed','thu','fri','sat'];
const today = dayMap[new Date().getDay()];
const todayCard = document.getElementById(`hours-${today}`);
if (todayCard) {
  todayCard.style.borderColor = 'rgba(232,19,42,0.6)';
  todayCard.style.background = 'rgba(232,19,42,0.1)';
  todayCard.style.boxShadow = '0 0 30px rgba(232,19,42,0.15)';
  const dayName = todayCard.querySelector('.day-name');
  if (dayName) {
    const chip = document.createElement('span');
    chip.textContent = 'Today';
    chip.style.cssText = 'font-size:.65rem;background:#22c55e;color:#fff;padding:.15rem .5rem;border-radius:20px;font-weight:700;margin-left:.25rem';
    dayName.appendChild(chip);
  }
}

// ===== ANIMATE ON SCROLL =====
const animItems = document.querySelectorAll('.hours-card, .contact-item, .strip-card, .about-image-card, .about-content, .gallery-card');
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      scrollObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

animItems.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  scrollObserver.observe(el);
});
