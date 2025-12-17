// Initialize Lucide Icons
lucide.createIcons();

// Set Current Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = menuBtn.querySelector('i');

let isMenuOpen = false;

menuBtn.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen;
  if (isMenuOpen) {
    mobileMenu.classList.remove('hidden');
    mobileMenu.classList.add('flex');
    // Change icon to X (handled by re-rendering or swapping SVG)
    // For simplicity with Lucide in vanilla, we can just toggle visibility or classes
    // But re-rendering the specific icon is cleaner with vanilla JS replace
    menuBtn.innerHTML = '<i data-lucide="x" class="w-7 h-7"></i>';
    lucide.createIcons();
  } else {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    menuBtn.innerHTML = '<i data-lucide="menu" class="w-7 h-7"></i>';
    lucide.createIcons();
  }
});

// Close mobile menu when clicking a link
const mobileLinks = document.querySelectorAll('.mobile-link');
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    isMenuOpen = false;
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    menuBtn.innerHTML = '<i data-lucide="menu" class="w-7 h-7"></i>';
    lucide.createIcons();
  });
});

// Navbar Scroll Effect
const header = document.getElementById('main-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('shadow-md', 'py-2');
    header.classList.remove('py-4', 'bg-white/90');
    header.classList.add('bg-white');
  } else {
    header.classList.remove('shadow-md', 'py-2', 'bg-white');
    header.classList.add('py-4', 'bg-white/90');
  }
});