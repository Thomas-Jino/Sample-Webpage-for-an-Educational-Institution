let slideIndex = 0;
let slides = document.querySelectorAll(".slides");
let autoPlay = true;
let autoPlayTimeout;
let autoResumeDelay = 2000; // 10 seconds

function showSlides(n) {
  slides.forEach((slide, index) => {
    slide.style.opacity = "0";
  });
  slides[n].style.opacity = "1";
}

function plusSlides(n) {
  slideIndex = (slideIndex + n + slides.length) % slides.length;
  showSlides(slideIndex);

  // Pause auto-play and set resume timer
  autoPlay = false;
  clearTimeout(autoPlayTimeout);
  autoPlayTimeout = setTimeout(() => {
    autoPlay = true;
  }, autoResumeDelay);
}

function autoSlide() {
  if (autoPlay) {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlides(slideIndex);
  }
  setTimeout(autoSlide, 4000); // 4s interval between slides
}

// Initialize
showSlides(slideIndex);
autoSlide();