// Smooth Scroll for Navbar Links
const navLinks = document.querySelectorAll('nav a.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Navbar Color Change on Scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(30, 60, 114, 0.95)'; // solid blue
    navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    navbar.querySelectorAll('.nav-link').forEach(link => link.style.color = '#fff');
    navbar.querySelector('.navbar-brand').style.color = '#fff';
  } else {
    navbar.style.background = 'rgba(255, 255, 255, 0.85)';
    navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
    navbar.querySelectorAll('.nav-link').forEach(link => link.style.color = '#1e3c72');
    navbar.querySelector('.navbar-brand').style.color = '#1e3c72';
  }
});

// Scroll Reveal Animations
const sections = document.querySelectorAll('section');
const observerOptions = {
  threshold: 0.2
};

const sectionObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// Back-to-Top Button
const backToTop = document.createElement('button');
backToTop.innerText = '↑';
backToTop.id = 'backToTop';
document.body.appendChild(backToTop);

backToTop.style.position = 'fixed';
backToTop.style.bottom = '30px';
backToTop.style.right = '30px';
backToTop.style.padding = '10px 15px';
backToTop.style.fontSize = '20px';
backToTop.style.border = 'none';
backToTop.style.borderRadius = '50%';
backToTop.style.background = '#1e3c72';
backToTop.style.color = '#fff';
backToTop.style.cursor = 'pointer';
backToTop.style.display = 'none';
backToTop.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
backToTop.style.zIndex = '1000';

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
