// Animação de entrada ao carregar a página já está no CSS
// Para animação ao rolar, usando Intersection Observer

document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 150); // Stagger de 150ms
            }
        });
    }, observerOptions);

    // Adicionar classe aos elementos que devem animar ao scroll
    const elementsToAnimate = document.querySelectorAll('#cta, #banner, .shape, #menu, .Produto');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
});