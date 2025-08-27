const mobileMenuButton = document.getElementById('mobile-menu-button');
const mainNav = document.getElementById('main-nav');
const navLinks = mainNav.querySelectorAll('a');

// Fonction pour fermer le menu mobile
const closeMobileMenu = () => {
    // Vérifie si la classe 'hidden' existe avant de l'ajouter
    if (!mainNav.classList.contains('hidden')) {
        mainNav.classList.add('hidden');
        mainNav.classList.remove('flex', 'flex-col', 'absolute', 'top-16', 'left-0', 'right-0', 'bg-soumara-cream', 'w-full', 'p-4', 'shadow-lg', 'space-y-4');
    }
};

// Bascule l'affichage du menu mobile au clic du bouton
mobileMenuButton.addEventListener('click', () => {
    
    mainNav.classList.toggle('hidden');
    mainNav.classList.toggle('flex');
    mainNav.classList.toggle('flex-col');
    mainNav.classList.toggle('absolute');
    mainNav.classList.toggle('top-16');
    mainNav.classList.toggle('left-0');
    mainNav.classList.toggle('right-0');
    mainNav.classList.toggle('bg-soumara-cream');
    mainNav.classList.toggle('w-full');
    mainNav.classList.toggle('p-4');
    mainNav.classList.toggle('shadow-lg');
    mainNav.classList.toggle('space-y-4');
});

// Ferme le menu mobile lors d'un clic sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
            closeMobileMenu();
        }
    });
});