// Animações 3D e efeitos visuais para o aplicativo

document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('#nav_list .nav-item');

    navItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.1)';
            item.style.transition = 'transform 0.3s ease';
            item.style.color = 'var(--site-yellow)';
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1)';
            item.style.color = '';
        });
    });

    const btnFinalizar = document.getElementById('finalizarBtn');
    btnFinalizar.addEventListener('mouseenter', () => {
        btnFinalizar.style.transform = 'translateY(-5px)';
        btnFinalizar.style.transition = 'transform 0.3s ease, background-color 0.3s ease';
        btnFinalizar.style.backgroundColor = 'rgba(255, 255, 0, 0.8)'; // Amarelo
    });

    btnFinalizar.addEventListener('mouseleave', () => {
        btnFinalizar.style.transform = 'translateY(0)';
        btnFinalizar.style.backgroundColor = '';
    });
});