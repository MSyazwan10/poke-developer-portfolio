/**
 * Poké-Developer Portfolio JavaScript
 * - Dynamic category filtering on certifications
 * - Accessible state management (aria-pressed updates)
 * - Accessible client-side contact validation
 */

document.addEventListener('DOMContentLoaded', () => {
  initProjectFilter();
  initContactFormValidation();
});

function initProjectFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filterValue = button.getAttribute('data-filter');

      filterButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });
}

function initContactFormValidation() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (!form) return;

  const nameInput = document.getElementById('challenger-name');
  const emailInput = document.getElementById('challenger-email');
  const messageInput = document.getElementById('battle-message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    if (nameInput.value.trim().length < 2) {
      nameError.textContent = 'Please enter your name (minimum 2 characters).';
      nameInput.setAttribute('aria-invalid', 'true');
      isValid = false;
    } else {
      nameError.textContent = '';
      nameInput.removeAttribute('aria-invalid');
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = 'Please enter a valid email address.';
      emailInput.setAttribute('aria-invalid', 'true');
      isValid = false;
    } else {
      emailError.textContent = '';
      emailInput.removeAttribute('aria-invalid');
    }

    // Validate Message
    if (messageInput.value.trim().length < 10) {
      messageError.textContent = 'Please provide message details (minimum 10 characters).';
      messageInput.setAttribute('aria-invalid', 'true');
      isValid = false;
    } else {
      messageError.textContent = '';
      messageInput.removeAttribute('aria-invalid');
    }

    if (isValid && feedback) {
      feedback.className = 'form-status success';
      feedback.textContent = 'Challenge sent successfully! Syazwan will review your transmission and respond within 24 hours.';
      form.reset();
    }
  });
}
