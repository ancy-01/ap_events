// Sidebar Toggle
const sidebar = document.getElementById('sidebar');
const hamburger = document.getElementById('hamburger');

hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});

// Smooth Scroll
const links = document.querySelectorAll('.sidebar-link');
const sections = document.querySelectorAll('section');

// Assign colors to sections
const sectionColors = {
  home: '#FF5733',
  events: '#FF8F66',
  about: '#33A1FF',
  contact: '#8D33FF'
};

// Smooth scroll & active link
links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    window.scrollTo({
      top: targetSection.offsetTop,
      behavior: 'smooth'
    });

    // Close sidebar on small screens
    if(window.innerWidth <= 768) {
      sidebar.classList.remove('active');
    }
  });
});

// Highlight active section and change sidebar link color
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
    link.style.backgroundColor = '';
    if (link.getAttribute('href').substring(1) === current) {
      link.classList.add('active-link');
      link.style.backgroundColor = sectionColors[current];
      link.style.color = '#FF8F66';
    }
  });
});

// Dark Mode Toggle
const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});
