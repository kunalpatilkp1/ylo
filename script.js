const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const yearEl = document.getElementById('year');
const form = document.getElementById('signupForm');
const formStatus = document.getElementById('formStatus');

yearEl.textContent = String(new Date().getFullYear());

const storedTheme = localStorage.getItem('theme');
if (storedTheme === 'dark') {
  root.classList.add('dark');
  themeToggle.textContent = '☀️';
}

themeToggle?.addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  themeToggle.textContent = dark ? '☀️' : '🌙';
});

menuBtn?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

nav?.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    formStatus.textContent = 'Please fill all fields correctly.';
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  formStatus.textContent = `Thanks ${data.name}, your YLO onboarding request is submitted.`;
  form.reset();
});
