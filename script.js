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
