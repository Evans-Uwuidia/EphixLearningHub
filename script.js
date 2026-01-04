document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navbar = document.getElementById('navbar');
  const hero = document.querySelector('.hero');

  // Toggle Hamburger + Mobile Menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Sticky Navbar After Hero
  window.addEventListener('scroll', () => {
    const heroHeight = hero.offsetHeight;

    if (window.scrollY > heroHeight - 80) {
      navbar.classList.add('sticky');
    } else {
      navbar.classList.remove('sticky');
    }
  });

  // Auto-highlight active page (optional)
  const currentPage = window.location.pathname.split('/').pop();

  document.querySelectorAll('.nav-links a').forEach((link) => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active-link');
    }
  });
});

//STAT-FUNCTIONALITY
const counters = document.querySelectorAll('.counter');
let started = false; // Prevents running animation twice

function startCounting() {
  counters.forEach((counter) => {
    const target = +counter.getAttribute('data-target');
    let count = 0;

    const updateCount = () => {
      const speed = 20; // smaller = faster
      if (count < target) {
        count++;
        counter.textContent = count;
        setTimeout(updateCount, speed);
      } else {
        counter.textContent = target;
      }
    };

    updateCount();
  });
}

function checkVisibility() {
  const section = document.getElementById('statsSection');
  const sectionTop = section.getBoundingClientRect().top;

  if (sectionTop < window.innerHeight && !started) {
    startCounting();
    started = true;
  }
}

window.addEventListener('scroll', checkVisibility);

// TESTIMONIAL SLIDER
const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('dots');

const cards = document.querySelectorAll('.testimonial-card');
let currentIndex = 0;
let cardsToShow = 3;

// Update cardsToShow based on screen size
function updateCardsToShow() {
  if (window.innerWidth < 600) {
    cardsToShow = 1;
  } else if (window.innerWidth < 900) {
    cardsToShow = 2;
  } else {
    cardsToShow = 3;
  }
}

function updateSlider() {
  const cardWidth = cards[0].offsetWidth + 20;
  slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  updateDots();
}

// Dots
function createDots() {
  dotsContainer.innerHTML = '';
  const dotCount = cards.length - cardsToShow + 1;

  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement('span');
    if (i === currentIndex) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentIndex = i;
      updateSlider();
    });
    dotsContainer.appendChild(dot);
  }
}

function updateDots() {
  const dots = document.querySelectorAll('.dots span');
  dots.forEach((dot) => dot.classList.remove('active'));
  if (dots[currentIndex]) dots[currentIndex].classList.add('active');
}

// Buttons
nextBtn.addEventListener('click', () => {
  if (currentIndex < cards.length - cardsToShow) {
    currentIndex++;
    updateSlider();
  }
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
});

// Init
window.addEventListener('resize', () => {
  updateCardsToShow();
  currentIndex = 0;
  createDots();
  updateSlider();
});

updateCardsToShow();
createDots();
updateSlider();

//CONTACT FORM
