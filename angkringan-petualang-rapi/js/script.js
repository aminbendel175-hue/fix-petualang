const button = document.querySelector('.menu-button');
const links = document.querySelector('.nav-links');
if (button && links) {
  button.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));
  });
}
const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();
const contactForm = document.querySelector('[data-contact-form]');
if (contactForm) contactForm.addEventListener('submit', event => {
  event.preventDefault();
  contactForm.reset();
  contactForm.querySelector('.notice').style.display = 'block';
});
