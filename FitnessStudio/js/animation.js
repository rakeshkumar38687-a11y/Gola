/* ==========================================================================
   FITNESS STUDIO - SCROLL REVEAL (HOSTINGER COMPATIBLE)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    // Use Intersection Observer for lightweight performance
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, // Viewport
            rootMargin: '0px',
            threshold: 0.15 // 15% visibility triggers activation
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        }, observerOptions);

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        const revealOnScrollFallback = () => {
            const triggerBottom = window.innerHeight * 0.85;

            revealElements.forEach(el => {
                const elTop = el.getBoundingClientRect().top;

                if (elTop < triggerBottom) {
                    el.classList.add('revealed');
                }
            });
        };

        window.addEventListener('scroll', revealOnScrollFallback);
        revealOnScrollFallback(); // Initial execution
    }
});
