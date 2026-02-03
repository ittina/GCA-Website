// Select slides and arrow buttons
const slides = document.querySelectorAll('.carousel img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let current = 0;

// Function to show a specific slide
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active'); // hide all slides
  });
  slides[index].classList.add('active'); // show current slide
}

// Arrow button click events
prevBtn.addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length; // loop back
  showSlide(current);
});

nextBtn.addEventListener('click', () => {
  current = (current + 1) % slides.length; // loop forward
  showSlide(current);
});

// Auto-slide every 4 seconds
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 4000);

// Optional: show first slide on page load
showSlide(current);
