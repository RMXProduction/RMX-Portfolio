/*=============== CUSTOM CURSOR ===============*/
const cursor = document.querySelector('.cursor');

if (cursor) {
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.remove('cursor--hide');
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.add('cursor--hide');
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    cursor.style.left = `${cursorX - 25}px`;
    cursor.style.top = `${cursorY - 25}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
}

/*=============== WORK TABS ===============*/
const tabs = document.querySelectorAll('[data-target]');
const tabContents = document.querySelectorAll('[data-content]');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = document.querySelector(tab.dataset.target);

    tabContents.forEach((tc) => tc.classList.remove('work-active'));
    if (target) target.classList.add('work-active');

    tabs.forEach((t) => t.classList.remove('work-active'));
    tab.classList.add('work-active');
  });
});

/*=============== SERVICES ACCORDION ===============*/
const servicesCards = document.querySelectorAll('.services__card');

servicesCards.forEach((card) => {
  const btn = card.querySelector('.services__button');
  const info = card.querySelector('.services__info');

  if (!btn || !info) return;

  btn.addEventListener('click', () => {
    const isOpen = card.classList.contains('services__open');

    if (isOpen) {
      info.style.height = '0px';
      card.classList.remove('services__open');
    } else {
      info.style.height = `${info.scrollHeight}px`;
      card.classList.add('services__open');
    }
  });
});

/*=============== SWIPER PROJECTS ===============*/
if (typeof Swiper !== 'undefined') {
  new Swiper('.projects__swiper', {
    loop: true,
    spaceBetween: 24,
    grabCursor: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1150: {
        slidesPerView: 3,
      },
    },
  });
}

/*=============== COPY EMAIL ===============*/
const contactBtn = document.getElementById('contact-btn');
const contactEmail = 'info.visualsbyraffay@gmail.com';

if (contactBtn) {
  contactBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(contactEmail).then(() => {
      const originalText = contactBtn.innerHTML;
      contactBtn.innerHTML = 'Email Copied! <i class="ri-check-line"></i>';
      setTimeout(() => {
        contactBtn.innerHTML = originalText;
      }, 2500);
    });
  });
}

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
  const scrollDown = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 58;
    const sectionId = current.getAttribute('id');
    const sectionsClass = document.querySelector(`.nav__list a[href*="${sectionId}"]`);

    if (sectionsClass) {
      if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
        sectionsClass.classList.add('active-link');
      } else {
        sectionsClass.classList.remove('active-link');
      }
    }
  });
};
window.addEventListener('scroll', scrollActive);

/*=============== SCROLL REVEAL ANIMATION ===============*/
if (typeof ScrollReveal !== 'undefined') {
  const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
  });

  sr.reveal('.home__data, .home__info, .about__data, .contact__data');
  sr.reveal('.home__image, .about__image', { origin: 'bottom' });
  sr.reveal('.projects__card, .services__card, .work__card', { interval: 100 });
}
