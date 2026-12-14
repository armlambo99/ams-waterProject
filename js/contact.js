/* ============================================
   AMS WATER — Contact Form JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  const form = document.getElementById('contactForm');
  const successMessage = document.getElementById('formSuccess');

  if (!form) return;

  // --- Real-time validation ---
  const inputs = form.querySelectorAll('.form-control, .form-select');
  inputs.forEach(function (input) {
    input.addEventListener('blur', function () { validateField(this); });
    input.addEventListener('input', function () {
      if (this.classList.contains('is-invalid')) validateField(this);
    });
  });

  function validateField(field) {
    let valid = true;

    if (field.hasAttribute('required') && !field.value.trim()) {
      valid = false;
    }

    if (field.type === 'email' && field.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value.trim())) valid = false;
    }

    if (field.type === 'tel' && field.value.trim()) {
      const phoneRegex = /^[\d\s\+\-\(\)]{7,}$/;
      if (!phoneRegex.test(field.value.trim())) valid = false;
    }

    field.classList.toggle('is-invalid', !valid);
    return valid;
  }

  // --- Form submission ---
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Honeypot spam check
    const honeypot = form.querySelector('input[name="website"]');
    if (honeypot && honeypot.value) return;

    let allValid = true;
    inputs.forEach(function (input) {
      if (!validateField(input)) allValid = false;
    });

    if (!allValid) {
      // Scroll to first invalid
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Simulate submission (replace with Formspree / Web3Forms / EmailJS in production)
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(function () {
      form.style.display = 'none';
      if (successMessage) successMessage.style.display = 'block';
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1500);
  });
});