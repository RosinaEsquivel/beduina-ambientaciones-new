// Shared navigation behavior
document.addEventListener('DOMContentLoaded', () => {
  // Mark active nav link based on current page
  const links = document.querySelectorAll('.navbar__link');
  links.forEach(link => {
    if (link.getAttribute('href') === window.location.pathname.split('/').pop()) {
      link.classList.add('active');
    }
  });

  // Mobile menu toggle (hamburger)
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav-menu');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked
    nav.querySelectorAll('.navbar__link').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

  const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');

  dropdownTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const parentDropdown = trigger.closest('.dropdown');
      const isOpen = parentDropdown.classList.contains('is-open');

      // Close all other dropdowns
      document.querySelectorAll('.dropdown').forEach(dropdown => {
        dropdown.classList.remove('is-open');
        const btn = dropdown.querySelector('.dropdown-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      // Toggle current
      if (!isOpen) {
        parentDropdown.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    const isDropdownClick = e.target.closest('.dropdown');
    // For mobile nav menu outer clicks (existing logic)
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('nav-menu');
    if (toggle && nav && !toggle.contains(e.target) && !nav.contains(e.target)) {
      nav.classList.remove('open');
      toggle.classList.remove('open');
    }

    // For dropdowns
    if (!isDropdownClick) {
      document.querySelectorAll('.dropdown').forEach(dropdown => {
        dropdown.classList.remove('is-open');
        const btn = dropdown.querySelector('.dropdown-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Close dropdowns on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.dropdown').forEach(dropdown => {
        dropdown.classList.remove('is-open');
        const btn = dropdown.querySelector('.dropdown-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Search form
  const searchInput = document.querySelector('.navbar__search input');
  if (searchInput) {
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') e.preventDefault();
    });
  }

  // Newsletter form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input && input.value.trim()) {
        alert('Thank you for subscribing!');
        input.value = '';
      }
    });
  }

  // Contact form (contact.html and index.html)
  ['contact-form', 'home-contact-form'].forEach(id => {
    const form = document.getElementById(id);
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        form.reset();
      });
    }
  });
});
