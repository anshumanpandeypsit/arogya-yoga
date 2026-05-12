// ===== CONTACT PAGE JS =====

// Subject chips
document.querySelectorAll('.subject-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.subject-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    setTimeout(() => {
      contactForm.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) success.classList.add('show');
      showToast('Message sent successfully! We\'ll reply within 24 hours.', 'success', 4000);
    }, 1800);
  });
}

// Input animations
document.querySelectorAll('.form-input, .form-textarea').forEach(input => {
  input.addEventListener('focus', () => {
    input.parentElement?.classList.add('focused');
  });
  input.addEventListener('blur', () => {
    input.parentElement?.classList.remove('focused');
  });
});
