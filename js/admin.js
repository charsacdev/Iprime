// ===========================
// ADMIN PANEL JS
// Institutional Prime Copy
// ===========================

// ---- Sidebar mobile toggle ----
const sidebar = document.getElementById('adminSidebar');
const overlay = document.getElementById('sidebarOverlay');
const hamburger = document.getElementById('hamburgerBtn');
const logoutBtn = document.getElementById('adminLogoutBtn');

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
  document.body.style.overflow = '';
}

if (hamburger) hamburger.addEventListener('click', openSidebar);
if (overlay) overlay.addEventListener('click', closeSidebar);
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')) window.location.href = 'login.html';
  });
}

// ---- Password toggle helper ----
document.querySelectorAll('.pw-toggle-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const input = this.closest('.input-group').querySelector('input');
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    this.innerHTML = input.type === 'password' ? '👁' : '🙈';
  });
});

// ---- Copy to clipboard helper ----
window.copyToClipboard = function(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.innerHTML;
    btn.innerHTML = '✅';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('copied'); }, 1800);
  });
};

// ---- Show toast ----
window.showToast = function(message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.style.cssText = 'position:fixed;top:80px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
    document.body.appendChild(container);
  }
  const colors = { success: '#1a9e5c', danger: '#d93025', warning: '#c9941a', info: '#1B3A6B' };
  const toast = document.createElement('div');
  toast.style.cssText = `background:${colors[type]||colors.info};color:#fff;padding:12px 18px;border-radius:10px;font-size:0.875rem;font-weight:600;box-shadow:0 4px 16px rgba(0,0,0,0.18);min-width:220px;animation:slideInRight 0.3s ease;`;
  toast.innerHTML = `<style>@keyframes slideInRight{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:none}}</style>${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
};
