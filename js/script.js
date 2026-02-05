const menuIcon = document.getElementById('menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon from list to "X" when active
    const icon = menuIcon.querySelector('i');
    icon.classList.toggle('bi-list');
    icon.classList.toggle('bi-x');
});
