/* ==========================================================================
   FITNESS STUDIO - CORE SCRIPT MAIN (HOSTINGER COMPATIBLE)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header & Progress Indicator on Scroll
    const header = document.querySelector('.header');
    const progressBar = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        // Sticky Header Toggle
        if (window.scrollY > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }

        // Scroll Progress Bar Update
        const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolledPercentage = totalScrollableHeight ? (window.scrollY / totalScrollableHeight) * 100 : 0;
        if (progressBar) {
            progressBar.style.width = `${scrolledPercentage}%`;
        }
    });

    // 2. Mobile Menu Trigger Drawer Toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobilePanel = document.getElementById('mobile-nav-panel');

    if (menuBtn && mobilePanel) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = mobilePanel.classList.toggle('open');
            menuBtn.innerHTML = isOpen ? '✖' : '☰';
        });

        // Close when clicking outside
        document.addEventListener('click', () => {
            mobilePanel.classList.remove('open');
            menuBtn.innerHTML = '☰';
        });

        // Close on clicking link
        const mobileLinks = mobilePanel.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobilePanel.classList.remove('open');
                menuBtn.innerHTML = '☰';
            });
        });
    }

    // 3. Collapsible FAQ Accordion Panel
    const faqCards = document.querySelectorAll('.faq-card');
    
    faqCards.forEach(card => {
        const titleButton = card.querySelector('.faq-card-header');
        const arrow = card.querySelector('.faq-card-arrow');
        const contentBox = card.querySelector('.faq-card-body');

        if (titleButton && contentBox) {
            titleButton.addEventListener('click', () => {
                const isOpen = card.classList.contains('active');

                // Collapse all first (for accordion focus effect)
                faqCards.forEach(f => {
                    f.classList.remove('active');
                    const body = f.querySelector('.faq-card-body');
                    const arr = f.querySelector('.faq-card-arrow');
                    if (body) body.style.maxHeight = '0px';
                    if (arr) {
                        arr.style.transform = 'rotate(0deg)';
                        arr.style.color = 'var(--color-gray)';
                    }
                });

                if (!isOpen) {
                    card.classList.add('active');
                    contentBox.style.maxHeight = `${contentBox.scrollHeight}px`;
                    if (arrow) {
                        arrow.style.transform = 'rotate(180deg)';
                        arrow.style.color = 'var(--color-gold)';
                    }
                }
            });
        }
    });

    // Initially open first FAQ item
    if (faqCards.length > 0) {
        const firstCard = faqCards[0];
        const firstBody = firstCard.querySelector('.faq-card-body');
        const firstArrow = firstCard.querySelector('.faq-card-arrow');
        
        firstCard.classList.add('active');
        if (firstBody) firstBody.style.maxHeight = `${firstBody.scrollHeight}px`;
        if (firstArrow) {
            firstArrow.style.transform = 'rotate(180deg)';
            firstArrow.style.color = 'var(--color-gold)';
        }
    }
});
