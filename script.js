document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.page');
    let currentPage = 0;

    // Fonction pour l'animation des cœurs sur la page 1
    function createMagicHearts() {
        if (currentPage !== 1) return; // Ne crée des cœurs que sur la bonne page

        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = '❤'; // Le caractère du cœur
        
        const animationContainer = document.querySelector('#page-1 .heart-animation');
        animationContainer.appendChild(heart);

        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDuration = `${Math.random() * 3 + 2}s`; // Durée aléatoire

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    // Gère le clic sur les pages pour les tourner
    pages.forEach((page, index) => {
        page.style.zIndex = pages.length - index; // Gère l'ordre des pages

        page.addEventListener('click', () => {
            if (index === currentPage && index < pages.length - 1) {
                // Tourne la page courante si ce n'est pas la dernière
                page.style.transform = 'rotateY(-180deg)';
                page.style.zIndex = pages.length - (currentPage + 1);
                currentPage++;

                // Ajoute l'animation des cœurs pour la page 1 si on y arrive
                if (currentPage === 1) {
                    setInterval(createMagicHearts, 300);
                }

            } else if (index === currentPage - 1 && index >= 0) {
                // Tourne la page précédente pour revenir en arrière
                pages[currentPage - 1].style.transform = 'rotateY(0deg)';
                pages[currentPage - 1].style.zIndex = pages.length - (currentPage - 1);
                currentPage--;
            }
        });
    });
});