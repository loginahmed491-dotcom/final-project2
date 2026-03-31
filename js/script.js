// ===== Login Ahmed Portfolio - JavaScript =====

// Form Validation
function validateForm() {
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  let isValid = true;

  // Reset
  [name, email, message].forEach(el => { if(el) el.classList.remove('is-invalid'); });

  if (name && name.value.trim() === '') { name.classList.add('is-invalid'); isValid = false; }
  if (email && !isValidEmail(email.value)) { email.classList.add('is-invalid'); isValid = false; }
  if (message && message.value.trim() === '') { message.classList.add('is-invalid'); isValid = false; }

  if (isValid) {
    const success = document.getElementById('formSuccess');
    if (success) {
      success.classList.remove('d-none');
      setTimeout(() => success.classList.add('d-none'), 3000);
    }
    // Reset form
    document.getElementById('contactForm').reset();
  }
  return false; // Prevent actual submission
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Back to Top Button
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  }
});

// Add animation on scroll
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
  });
});
