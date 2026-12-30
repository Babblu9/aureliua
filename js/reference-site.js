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
  const params = new URLSearchParams(location.search);
  const requestedInterest = params.get('interest');
  if (requestedInterest && [...interest.options].some((option) => option.value === requestedInterest)) {
    interest.value = requestedInterest;
  }

  const resourceNames = {
    'aurelius-brochure': 'the Aurelius Brochure',
    'maths-wizkids': 'the Aurelius Maths Wizkids brochure',
    'ioqm-2028': 'the IOQM 2028 brochure',
    'academic-handout': 'the Academic Handout for 2027-29',
    'financial-handout': 'the Financial Handout for 2027-29',
    'a-book': 'the A-Book',
    'founders-note': "the Founder's Note",
    'open-letter': 'the Open Letter',
    'marcus-aurelius': 'Marcus Aurelius: Philosophy in Practice',
    'exam-jee-main': 'JEE Main study materials',
    'exam-jee-advanced': 'JEE Advanced study materials',
    'exam-bitsat': 'BITSAT study materials',
    'exam-isi': 'ISI Admission Test study materials',
    'exam-cmi': 'CMI Entrance Exam study materials',
    'exam-iat': 'IISER Aptitude Test study materials',
    'exam-ugee': 'UGEE study materials',
    'exam-ap-eapcet': 'AP EAPCET Engineering study materials',
    'exam-tg-eapcet': 'Telangana EAPCET study materials',
    'exam-nest': 'NEST study materials',
    'exam-math-olympiads': 'Mathematical Olympiad study materials',
    'exam-science-olympiads': 'Science Olympiads study materials',
    'exam-computing-olympiad': 'Indian Computing Olympiad study materials',
    'exam-sat': 'SAT study materials',
    'exam-ielts-academic': 'IELTS Academic study materials',
    'exam-ap': 'Advanced Placement study materials',
  };
  const requestedResource = resourceNames[params.get('resource')];
  if (requestedResource) {
    interest.add(new Option('Brochures and study materials', 'resources'));
    interest.value = 'resources';
    document.getElementById('question').value = `Please send me ${requestedResource}.`;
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
