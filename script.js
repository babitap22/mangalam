const stickyHeader = document.getElementById("stickyHeader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const dropdown = document.getElementById("dropdown");

let lastScrollTop = 0;

// Sticky Header Scroll Logic
window.addEventListener("scroll", () => {
  const currentScroll =
    window.pageYOffset || document.documentElement.scrollTop;

  const heroHeight = window.innerHeight * 0.8;

  // Show after first fold
  if (currentScroll > heroHeight) {
    // Scrolling Down
    if (currentScroll > lastScrollTop) {
      stickyHeader.classList.add("show");
    }

    // Scrolling Up
    else {
      stickyHeader.classList.remove("show");
    }
  } else {
    stickyHeader.classList.remove("show");
  }

  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

// Mobile Menu
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Mobile Dropdown
dropdown.addEventListener("click", () => {
  if (window.innerWidth <= 800) {
    dropdown.classList.toggle("active");
  }
});

const mainImage = document.getElementById("mainImage");

const thumbs = document.querySelectorAll(".thumb");

const prevBtn = document.querySelector(".prev");

const nextBtn = document.querySelector(".next");

/* =========================
       IMAGE ARRAY
    ========================= */

const images = [];

thumbs.forEach((thumb) => {
  images.push(thumb.src);
});

let currentIndex = 0;

/* =========================
       UPDATE IMAGE
    ========================= */

function updateMainImage(index) {
  mainImage.src = images[index];

  thumbs.forEach((thumb) => {
    thumb.classList.remove("active");
  });

  thumbs[index].classList.add("active");
}

/* =========================
       THUMB CLICK
    ========================= */

thumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    currentIndex = index;

    updateMainImage(currentIndex);
  });
});

// FAQ Section
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const icon = item.querySelector(".faq-icon");

  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    // Close all
    faqItems.forEach((faq) => {
      faq.classList.remove("active");

      faq.querySelector(".faq-icon").textContent = "+";
    });

    // Open clicked one
    if (!isActive) {
      item.classList.add("active");
      icon.textContent = "−";
    }
  });
});

/* =========================
       NEXT BUTTON
    ========================= */

nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  updateMainImage(currentIndex);
});

/* =========================
       PREV BUTTON
    ========================= */

prevBtn.addEventListener("click", () => {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  updateMainImage(currentIndex);
});

const track = document.getElementById("carouselTrack");

const cards = document.querySelectorAll(".card");

let currentSlide = 0;

function moveCarousel() {
  const cardWidth = cards[0].offsetWidth + 20;

  currentSlide++;

  if (currentSlide >= cards.length - 2) {
    currentSlide = 0;
  }

  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
}

/* AUTO CHANGE EVERY 15 SECONDS */

setInterval(() => {
  moveCarousel();
}, 15000);

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Quote Request Submitted Successfully!");

  contactForm.reset();
});
