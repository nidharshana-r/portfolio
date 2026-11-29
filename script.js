// 1. Dark / Light mode button
const themeBtn = document.createElement('button');
themeBtn.id = 'themeBtn';
themeBtn.textContent = 'Dark Mode';
document.body.appendChild(themeBtn);

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
});

// 2. Contact form email check
const form = document.getElementById('contactForm');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const value = emailInput.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (value === '') {
    emailError.style.color = 'red';
    emailError.textContent = 'Email is required.';
  } else if (!valid) {
    emailError.style.color = 'red';
    emailError.textContent = 'Please enter a valid email.';
  } else {
    emailError.style.color = 'green';
    emailError.textContent = 'Message sent successfully!';
    form.reset();
  }
});

// 3. Back to top button
const topBtn = document.createElement('button');
topBtn.id = 'topBtn';
topBtn.textContent = '↑';
document.body.appendChild(topBtn);

window.addEventListener('scroll', function () {
  topBtn.style.display = window.scrollY > 200 ? 'block' : 'none';
});

topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});