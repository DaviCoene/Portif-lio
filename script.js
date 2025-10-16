// script.js (VERSÃO ATUALIZADA COM SETAS E DRAG-TO-SCROLL)

document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.project-carousel');
    const prevButton = document.querySelector('.carousel-button.prev');
    const nextButton = document.querySelector('.carousel-button.next');
    
    if (!carousel || !prevButton || !nextButton) return;

    // --- LÓGICA DAS SETAS DE NAVEGAÇÃO ---
    const setupCarouselNavigation = () => {
        const firstCard = carousel.querySelector('.project-card');
        if (!firstCard) return;

        // Calcula a distância para rolar (largura de um card + o espaço entre eles)
        const gap = parseInt(window.getComputedStyle(carousel).gap);
        const scrollAmount = firstCard.offsetWidth + gap;

        nextButton.addEventListener('click', () => {
            carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevButton.addEventListener('click', () => {
            carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    };

    // --- LÓGICA DO ARRASTAR PARA ROLAR (DRAG-TO-SCROLL) ---
    const setupDragToScroll = () => {
        let isDown = false;
        let startX;
        let scrollLeft;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });
    };

    // Inicializa as duas funcionalidades
    setupCarouselNavigation();
    setupDragToScroll();
});