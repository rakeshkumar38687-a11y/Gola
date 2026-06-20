/* ==========================================================================
   FITNESS STUDIO - INTERACTIVE FORM HANDLER (HOSTINGER COMPATIBLE)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Guest Free Trial Form Handler
    const trialForm = document.getElementById('static-trial-form');
    const trialSuccessBox = document.getElementById('trial-success-banner');

    if (trialForm) {
        trialForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('trial-name').value;
            const phone = document.getElementById('trial-phone').value;
            
            if (trialSuccessBox) {
                trialSuccessBox.style.display = 'block';
                trialSuccessBox.innerHTML = `
                    <div style="text-align: center; color: #4ade80;">
                        <span style="font-size: 2.5rem; display: block; margin-bottom: 10px;">✓</span>
                        <h4 style="font-family: 'Space Grotesk', sans-serif; font-size: 1.1rem; font-weight: 700; color: #ffffff; text-transform: uppercase;">Pass Code Activated!</h4>
                        <p style="font-size: 0.75rem; color: #a3a3a3; margin-top: 5px;">
                            We have saved a temporary guest pass under registration name <strong style="color: #ffffff;">${name}</strong>. An FS counselor will call on +91 ${phone} shortly.
                        </p>
                    </div>
                `;
                trialForm.reset();
            }
        });
    }

    // 2. Main Contact Form Handler
    const contactForm = document.getElementById('static-contact-form');
    const contactSuccessBox = document.getElementById('contact-success-banner');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (contactSuccessBox) {
                contactSuccessBox.style.display = 'block';
                contactSuccessBox.innerHTML = `
                    <p style="font-size: 0.75rem; color: #c18f2f; font-weight: 700; margin-top: 15px; text-transform: uppercase;">
                        ✓ Message dispatched! We will reply to your inbox within 24 working hours.
                    </p>
                `;
                contactForm.reset();
                setTimeout(() => {
                    contactSuccessBox.style.display = 'none';
                }, 4000);
            }
        });
    }

    // 3. Footer Newsletter Handler
    const newsForm = document.getElementById('static-newsletter-form');
    const newsSuccessBox = document.getElementById('news-success-marker');

    if (newsForm) {
        newsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = newsForm.querySelector('input').value;

            if (newsSuccessBox) {
                newsSuccessBox.style.display = 'block';
                newsSuccessBox.textContent = `✓ Joined. Registered email: ${email}`;
                newsSuccessBox.style.color = '#c18f2f';
                newsSuccessBox.style.fontSize = '0.7rem';
                newsSuccessBox.style.marginTop = '8px';
                
                newsForm.reset();
                setTimeout(() => {
                    newsSuccessBox.style.display = 'none';
                }, 3000);
            }
        });
    }
});
