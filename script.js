// ===== Header scroll state =====
const header = document.getElementById('siteHeader');
function onScroll(){
  if(window.scrollY > 40){
    header.classList.add('scrolled');
  }else{
    header.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', onScroll);
onScroll();

// ===== Mobile nav toggle =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
function toggleNav(){
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
}
hamburger.addEventListener('click', toggleNav);
hamburger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleNav(); }
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ===== Fade-in on scroll =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
