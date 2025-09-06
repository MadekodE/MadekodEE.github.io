const fills = document.querySelectorAll('.skill-fill');

    function animateSkills() {
        fills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-width');
            fill.style.width = targetWidth;
        });
    }

    // Animation dès le chargement de la page
    window.addEventListener('load', animateSkills);