// ===========================
// USER DASHBOARD JS
// Institutional Prime Copy
// ===========================

// ---- Sidebar mobile toggle ----
const sidebar = document.getElementById('userSidebar');
const overlay = document.getElementById('sidebarOverlay');
const hamburger = document.getElementById('hamburgerBtn');
const logoutBtn = document.getElementById('logoutBtn');

function openSidebar() {
  if (sidebar) sidebar.classList.add('open');
  if (overlay) overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('show');
  document.body.style.overflow = '';
}

if (hamburger) hamburger.addEventListener('click', openSidebar);
if (overlay) overlay.addEventListener('click', closeSidebar);
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')) window.location.href = '../login.html';
  });
}

// ---- Password toggle ----
document.querySelectorAll('.pw-toggle-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const input = this.closest('.input-group').querySelector('input');
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    this.textContent = input.type === 'password' ? '👁' : '🙈';
  });
});

// ---- Copy to clipboard ----
window.copyToClipboard = function(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.innerHTML;
    btn.innerHTML = btn.classList.contains('copy-address-btn') ? '✅ Copied!' : '✅';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('copied'); }, 2000);
  }).catch(() => {
    // Fallback for older browsers
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta);
    ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
    const orig = btn.innerHTML;
    btn.innerHTML = '✅ Copied!';
    setTimeout(() => btn.innerHTML = orig, 2000);
  });
};

// ---- Show toast ----
window.showToast = function(message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.style.cssText = 'position:fixed;top:76px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:8px;max-width:300px;';
    document.body.appendChild(container);
  }
  const colors = { success: '#1a9e5c', danger: '#d93025', warning: '#c9941a', info: '#1B3A6B' };
  const toast = document.createElement('div');
  toast.style.cssText = `background:${colors[type]||colors.info};color:#fff;padding:12px 18px;border-radius:10px;font-size:0.875rem;font-weight:600;box-shadow:0 4px 16px rgba(0,0,0,0.16);animation:slideInRight .3s ease;`;
  toast.innerHTML = `<style>@keyframes slideInRight{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:none}}</style>${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3400);
};

// ---- Password strength ----
window.initPasswordStrength = function(inputId, barId, labelId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.addEventListener('input', function() {
    const val = this.value;
    const bar = document.getElementById(barId);
    const label = document.getElementById(labelId);
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    const colors = ['#d93025','#c9941a','#4caf50','#1a9e5c'];
    const labels = ['Weak','Fair','Good','Strong'];
    if (!val.length) { bar.style.width='0%'; label.textContent=''; return; }
    bar.style.width = (score*25)+'%';
    bar.style.background = colors[score-1]||colors[0];
    label.textContent = labels[score-1]||'Weak';
    label.style.color = colors[score-1]||colors[0];
  });
};
