// This file is for future interactions
// Example: sticky nav animations, form validation, etc.

console.log("EliteSupport International site loaded");

// ================= STICKY NAVBAR SCROLL =================

// Grab the navbar
const navbar = document.querySelector('.navbar');

// Listen for scroll events
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) { // 50px from top
    navbar.classList.add('scrolled'); // Add solid style
  } else {
    navbar.classList.remove('scrolled'); // Back to transparent
  }
});

// ================= MOBILE MENU TOGGLE =================

// Grab hamburger and nav links
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active'); // Show/hide nav
  hamburger.classList.toggle('open');  // Animate hamburger
});

// Optional: animate hamburger into X
// Add this CSS: