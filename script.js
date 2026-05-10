document.addEventListener('DOMContentLoaded', () => {
  // Hamburger menu toggle
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (href === 'index.html' && path === '')) {
      link.classList.add('active');
    }
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const answer = item.querySelector('.faq-answer');

      if (item.classList.contains('expanded')) {
        answer.style.height = answer.scrollHeight + 'px';
        requestAnimationFrame(() => { answer.style.height = '0'; });
        item.classList.remove('expanded');
      } else {
        answer.style.height = answer.scrollHeight + 'px';
        item.classList.add('expanded');
        answer.addEventListener('transitionend', function once() {
          answer.style.height = 'auto';
          answer.removeEventListener('transitionend', once);
        });
      }
    });
  });

  // FAQ expand/collapse all
  const toggleAllBtn = document.getElementById('toggle-all-btn');
  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      const expanding = toggleAllBtn.textContent.trim() === 'Expand All';

      document.querySelectorAll('.faq-item').forEach(item => {
        const answer = item.querySelector('.faq-answer');
        if (!answer) return;

        if (expanding && !item.classList.contains('expanded')) {
          answer.style.height = answer.scrollHeight + 'px';
          item.classList.add('expanded');
          answer.addEventListener('transitionend', function once() {
            answer.style.height = 'auto';
            answer.removeEventListener('transitionend', once);
          });
        } else if (!expanding && item.classList.contains('expanded')) {
          answer.style.height = answer.scrollHeight + 'px';
          requestAnimationFrame(() => { answer.style.height = '0'; });
          item.classList.remove('expanded');
        }
      });

      toggleAllBtn.textContent = expanding ? 'Collapse All' : 'Expand All';
    });
  }
});
