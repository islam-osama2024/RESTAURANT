const menuToggle = document.getElementById('menu-toggle');
const navList = document.getElementById('nav-list');

function setMenu(open) {
  if (!menuToggle || !navList) return;
  navList.classList.toggle('active', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (menuToggle && navList) {
  menuToggle.addEventListener('click', () => {
    setMenu(!navList.classList.contains('active'));
  });

  // القائمة كانت بتفضل مفتوحة فوق المحتوى بعد اختيار لينك
  navList.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });
}

const scrollToTopButton = document.getElementById("scroll-to-top");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (scrollToTopButton) {
  const toggleScrollButton = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    scrollToTopButton.classList.toggle("visible", y > 300);
  };

  window.addEventListener("scroll", toggleScrollButton, { passive: true });
  toggleScrollButton();

  scrollToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
  });
}

// dynamic footer year
var footerYear = document.getElementById('footer-year');
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

/* ---------- حجز ترابيزة (تجريبي: بيتسجّل في المتصفح بس) ---------- */
const reserveForm = document.getElementById('reserve-form');
const reserveDone = document.getElementById('reserve-done');
const reserveError = document.getElementById('reserve-error');
const RESERVE_KEY = 'saveurReservation';

function loadReservation() {
  try {
    return JSON.parse(localStorage.getItem(RESERVE_KEY) || 'null');
  } catch (e) {
    return null;
  }
}

function showReservation(res) {
  if (!reserveDone || !reserveForm) return;
  reserveForm.hidden = true;
  reserveDone.hidden = false;
  const guests = Number(res.guests) === 1 ? '1 guest' : res.guests + ' guests';
  reserveDone.innerHTML =
    '<h3>Table reserved! 🎉</h3>' +
    '<p><strong>' + escapeHtml(res.name) + '</strong> — ' + guests + '</p>' +
    '<p>' + escapeHtml(res.date) + ' at ' + escapeHtml(res.time) + '</p>' +
    '<p>Reference: <strong>' + escapeHtml(res.ref) + '</strong></p>' +
    '<p class="demo-note">We will confirm by phone: ' + escapeHtml(res.phone) + '</p>' +
    '<button type="button" class="reserve-cancel" id="reserve-cancel">Cancel reservation</button>';
  const cancelBtn = document.getElementById('reserve-cancel');
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      localStorage.removeItem(RESERVE_KEY);
      reserveDone.hidden = true;
      reserveDone.innerHTML = '';
      reserveForm.hidden = false;
      reserveForm.reset();
      setMinDate();
    });
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function setMinDate() {
  const dateInput = reserveForm && reserveForm.querySelector('input[name="date"]');
  if (!dateInput) return;
  const today = new Date();
  const iso = today.getFullYear() + '-' +
    String(today.getMonth() + 1).padStart(2, '0') + '-' +
    String(today.getDate()).padStart(2, '0');
  dateInput.min = iso;
}

if (reserveForm) {
  setMinDate();
  const existing = loadReservation();
  if (existing) showReservation(existing);

  reserveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (reserveError) reserveError.hidden = true;
    const data = new FormData(reserveForm);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const date = String(data.get('date') || '');
    const time = String(data.get('time') || '');
    const guests = String(data.get('guests') || '2');

    // مفيش حجز في الماضي
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const picked = date ? new Date(date + 'T00:00:00') : null;
    if (!name || name.length < 2 || !/^[0-9+ ]{7,15}$/.test(phone) || !picked || picked < today) {
      if (reserveError) {
        reserveError.textContent = 'Please check the form: a name, a valid phone number and a date from today onwards.';
        reserveError.hidden = false;
      }
      return;
    }

    const res = {
      name, phone, date, time, guests,
      ref: 'SV-' + Date.now().toString(36).toUpperCase().slice(-6)
    };
    localStorage.setItem(RESERVE_KEY, JSON.stringify(res));
    showReservation(res);
  });
}

/* ---------- اشتراك النشرة (تجريبي: بيتسجّل في المتصفح بس) ---------- */
const subscribeForm = document.getElementById('subscribe-form');
const subscribeDone = document.getElementById('subscribe-done');

if (subscribeForm) {
  if (localStorage.getItem('saveurSubscribed')) {
    subscribeForm.hidden = true;
    if (subscribeDone) subscribeDone.hidden = false;
  }
  subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = String(new FormData(subscribeForm).get('email') || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    localStorage.setItem('saveurSubscribed', email);
    subscribeForm.hidden = true;
    if (subscribeDone) subscribeDone.hidden = false;
  });
}
