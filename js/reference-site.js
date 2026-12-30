const mobileMenu = document.querySelector('.mobile-nav');
mobileMenu?.querySelectorAll('nav a').forEach((link) => {
  link.addEventListener('click', () => { mobileMenu.open = false; });
});

const carousel = document.querySelector('.testimonial-carousel');
if (carousel) {
  const slides = [...carousel.querySelectorAll('.testimonial-videos > article')];
  const position = carousel.querySelector('.testimonial-position');
  let active = Math.max(0, slides.findIndex((slide) => !slide.hidden));

  const show = (next) => {
    slides[active].querySelector('video')?.pause();
    active = (next + slides.length) % slides.length;
    slides.forEach((slide, index) => { slide.hidden = index !== active; });
    position.textContent = `${active + 1} of ${slides.length}`;
  };

  carousel.querySelector('[data-previous]')?.addEventListener('click', () => show(active - 1));
  carousel.querySelector('[data-next]')?.addEventListener('click', () => show(active + 1));
}

function revealHashTarget() {
  if (!location.hash) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!target) return;
  for (let parent = target; parent; parent = parent.parentElement) {
    if (parent.tagName === 'DETAILS') parent.open = true;
  }
  requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
}

window.addEventListener('hashchange', revealHashTarget);
revealHashTarget();

const enquiry = document.getElementById('enquiry');
if (enquiry) {
  const interest = document.getElementById('interest');
  const requestedInterest = new URLSearchParams(location.search).get('interest');
  if (requestedInterest && [...interest.options].some((option) => option.value === requestedInterest)) {
    interest.value = requestedInterest;
  }

  enquiry.addEventListener('submit', (event) => {
    event.preventDefault();
    const topic = interest.selectedOptions[0].textContent.trim();
    const question = document.getElementById('question').value.trim();
    const message = `Hello Aurelius Academy, I would like to discuss ${topic}.${question ? `\n\n${question}` : ''}`;
    if (event.submitter?.value === 'email') {
      location.href = `mailto:info@aureliusacademy.in?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(message)}`;
    } else {
      window.open(`https://wa.me/919121473399?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    }
  });
}
