const sidebar = document.getElementById('sidebar');
const hamburger = document.getElementById('hamburger');
const toggleTheme = document.getElementById('toggle-theme');
const links = document.querySelectorAll('.sidebar-link');
const sections = document.querySelectorAll('section');

// Sidebar toggle
hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});

// Smooth scroll
links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    window.scrollTo({
      top: targetSection.offsetTop,
      behavior: 'smooth'
    });

    if (window.innerWidth <= 768) {
      sidebar.classList.remove('active');
    }
  });
});

// Highlight active section
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  links.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href').substring(1) === current) {
      link.classList.add('active-link');
    }
  });
});

// Dark mode toggle
toggleTheme.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
});