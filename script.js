// Typed.js effect
const typed = new Typed(".typed-text", {
  strings: ["Malela", "a Frontend developer", "a 10 year old Coder "],
  typeSpeed: 100,
  backSpeed: 60,
  loop: true
});

// ScrollReveal animations
ScrollReveal().reveal('.home', { delay: 200 });
ScrollReveal().reveal('.about', { delay: 400 });
ScrollReveal().reveal('.skills', { delay: 600 });
ScrollReveal().reveal('.contact', { delay: 800 });

// Toggle menu
document.getElementById("nav-toggle").onclick = () => {
  document.getElementById("nav-menu").classList.toggle("show");
};
// ...existing code...

// Brightness/Dark mode toggle
const modeToggle = document.getElementById('mode-toggle');
modeToggle.onclick = function () {
  document.body.classList.toggle('dark-mode');
  // Change icon/text based on mode
  if (document.body.classList.contains('dark-mode')) {
    modeToggle.textContent = '☀️';
  } else {
    modeToggle.textContent = '🌙';
  }
};
// Set initial icon
modeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';