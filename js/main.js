// ========== CONFIG ==========
// WhatsApp del studio (0212-7623634): cursos, citas, reservas y alquiler
const WHATSAPP_STUDIO = '582127623634';

// ========== NAVBAR ==========
const navbar = document.getElementById('navbar');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('is-scrolled', window.scrollY > 10);
});

burger.addEventListener('click', () => navLinks.classList.toggle('is-open'));
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('is-open'));
});
// Cerrar el menú al tocar fuera de él o con la tecla Escape
document.addEventListener('click', e => {
  if (navLinks.classList.contains('is-open') && !navLinks.contains(e.target) && !burger.contains(e.target)) {
    navLinks.classList.remove('is-open');
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') navLinks.classList.remove('is-open'); });

// ========== ENLACES DE WHATSAPP ==========
// Cada botón con data-wa abre WhatsApp con un mensaje ya escrito
document.querySelectorAll('[data-wa]').forEach(btn => {
  const phone = btn.dataset.phone || WHATSAPP_STUDIO;
  const text = `Hola Kios, quiero información sobre ${btn.dataset.wa}`;
  btn.href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  btn.target = '_blank';
  btn.rel = 'noopener';
});

// ========== ANIMACIÓN AL HACER SCROLL ==========
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ========== AÑO DEL FOOTER ==========
document.getElementById('year').textContent = new Date().getFullYear();

// ========== CINTA DE RESULTADOS (STUDIO) ==========
// Las flechas desplazan la cinta una foto; se ocultan al llegar a cada extremo
const ribbon = document.getElementById('ribbon');
if (ribbon) {
  const track = ribbon.querySelector('.ribbon__track');
  const prev = ribbon.querySelector('.ribbon__btn--prev');
  const next = ribbon.querySelector('.ribbon__btn--next');
  const step = () => track.querySelector('img').offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0);
  const update = () => {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();
}
