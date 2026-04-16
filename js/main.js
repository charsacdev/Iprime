// ===========================
// INSTITUTIONAL PRIME COPY
// Main JavaScript
// ===========================

// --- Navbar scroll effect ---
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// --- Mobile menu toggle ---
const mobileToggle = document.querySelector('.navbar-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// --- Chat widget ---
const chatBtn = document.querySelector('.chat-widget-btn');
const chatPanel = document.querySelector('.chat-panel');
const chatClose = document.querySelector('.chat-close');
if (chatBtn && chatPanel) {
  chatBtn.addEventListener('click', () => chatPanel.classList.toggle('open'));
  if (chatClose) chatClose.addEventListener('click', () => chatPanel.classList.remove('open'));
}

// --- Password toggle ---
document.querySelectorAll('.input-icon[data-toggle-pw]').forEach(icon => {
  icon.addEventListener('click', () => {
    const input = icon.closest('.input-wrapper').querySelector('input');
    if (input.type === 'password') {
      input.type = 'text';
      icon.textContent = '🙈';
    } else {
      input.type = 'password';
      icon.textContent = '👁';
    }
  });
});

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// --- Active nav link highlight ---
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.navbar-links a, .mobile-menu a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

// --- Sidebar toggle for mobile dashboard ---
const sidebarToggle = document.querySelector('.sidebar-toggle');
const sidebar = document.querySelector('.sidebar');
if (sidebarToggle && sidebar) {
  sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}

// --- Form validation helper ---
function validateField(input, errorEl, rule) {
  const val = input.value.trim();
  const err = rule(val);
  if (err) {
    input.classList.add('error');
    if (errorEl) errorEl.textContent = err;
    return false;
  }
  input.classList.remove('error');
  if (errorEl) errorEl.textContent = '';
  return true;
}

// --- Show alert helper ---
function showAlert(container, type, message) {
  container.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
  container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// --- Connect account form ---
const connectForm = document.getElementById('connectForm');
if (connectForm) {
  connectForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type=submit]');
    btn.disabled = true;
    btn.textContent = 'Connecting…';

    // Simulate API call
    setTimeout(() => {
      const alertBox = document.getElementById('connectAlert');
      if (alertBox) {
        alertBox.innerHTML = `
          <div class="alert alert-success">
            🎉 <strong>Account Connected Successfully!</strong><br>
            A confirmation email has been sent to your registered address. Welcome to Institutional Prime Copy!
          </div>`;
        connectForm.reset();
      }
      btn.disabled = false;
      btn.textContent = 'Connected ✓';
      btn.style.background = 'var(--success)';
    }, 1800);
  });
}

// --- Plans select animation ---
document.querySelectorAll('.pricing-card .btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.pricing-card').forEach(c => c.classList.remove('selected'));
    this.closest('.pricing-card').classList.add('selected');
  });
});
