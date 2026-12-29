const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const dropdownToggle = document.querySelector('.dropdown-toggle');
const dropdown = document.querySelector('.dropdown');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

dropdownToggle.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        e.preventDefault();
        dropdown.classList.toggle('open');
    }
});