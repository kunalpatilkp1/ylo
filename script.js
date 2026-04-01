const root = document.documentElement;
const yearEl = document.getElementById('year');
const themeToggle = document.getElementById('themeToggle');
const signupForm = document.getElementById('signupForm');
const formStatus = document.getElementById('formStatus');

yearEl.textContent = String(new Date().getFullYear());

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  root.classList.add('dark');
  themeToggle.textContent = '☀️';
}

themeToggle?.addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  themeToggle.textContent = dark ? '☀️' : '🌙';
});

signupForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!signupForm.checkValidity()) {
    formStatus.textContent = 'Please complete all required fields correctly.';
    return;
  }

  const data = Object.fromEntries(new FormData(signupForm).entries());
  formStatus.textContent = `Thanks ${data.name}! Your trial request is submitted. We'll contact you soon.`;
  signupForm.reset();
});
