const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    toggle.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));
}
document.querySelectorAll('.wa-link').forEach(link => {
  const message = link.dataset.message || 'Hello, I would like to make an enquiry.';
  link.href = `https://wa.me/2349160230893?text=${encodeURIComponent(message)}`;
  link.target = '_blank';
  link.rel = 'noopener';
});
document.getElementById('year').textContent = new Date().getFullYear();
