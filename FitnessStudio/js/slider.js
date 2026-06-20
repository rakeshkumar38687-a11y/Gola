/* ==========================================================================
   FITNESS STUDIO - BEFORE/AFTER IMAGE DECODER (HOSTINGER COMPATIBLE)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const sliderInput = document.getElementById('transformation-divider');
    const afterImageOverlay = document.getElementById('after-img-wrap');
    const handlerBar = document.getElementById('divider-handle-bar');

    if (sliderInput && afterImageOverlay && handlerBar) {
        sliderInput.addEventListener('input', (e) => {
            const pct = parseFloat(e.target.value);
            afterImageOverlay.style.clipPath = `polygon(0 0, ${pct}% 0, ${pct}% 100%, 0 100%)`;
            handlerBar.style.left = `${pct}%`;
        });
    }

    // Story buttons click tab switcher logic
    const storyTabs = document.querySelectorAll('.story-tab-btn');
    const beforeImg = document.getElementById('trans-before-img');
    const afterImg = document.getElementById('trans-after-img');
    const clientName = document.getElementById('trans-client-name');
    const clientMeta = document.getElementById('trans-client-meta');
    const specTarget = document.getElementById('trans-card-strategy');
    const originalWeight = document.getElementById('trans-start-weight');
    const finalWeight = document.getElementById('trans-end-weight');
    const testimonialPara = document.getElementById('trans-quote-text');

    const storiesData = {
        'story-1': {
            name: "Prashant Gupta",
            age: 28,
            duration: "6 Months",
            goal: "Lean Muscle Reconstruction",
            beforeW: "84 kg (31% Body Fat)",
            afterW: "71 kg (13% Body Fat)",
            text: "Under Vikram's progressive heavy loading lifting formulas and calorie deficit tracking, Prashant dropped visceral waist fat while expanding his shoulders.",
            beforeImg: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400&blur=2",
            afterImg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400"
        },
        'story-2': {
            name: "Komal Chawla",
            age: 24,
            duration: "4 Months",
            goal: "Female Posture & Strength Conditioning",
            beforeW: "69 kg (Chronic stress fatigue)",
            afterW: "58 kg (Enthusiastic and Athletic)",
            text: "Komal joined Pooja's morning girls slot. In 4 months of progressive training and calorie tracking, she reversed severe fatigue symptoms and regained muscular posture.",
            beforeImg: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400&blur=2",
            afterImg: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400"
        }
    };

    storyTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            storyTabs.forEach(btn => btn.classList.remove('active'));
            tab.classList.add('active');

            const id = tab.dataset.story;
            const data = storiesData[id];

            if (data) {
                // Update images
                beforeImg.src = data.beforeImg;
                afterImg.src = data.afterImg;

                // Update text
                clientName.textContent = data.name;
                clientMeta.textContent = `Age: ${data.age} • Duration: ${data.duration}`;
                specTarget.textContent = data.goal;
                originalWeight.textContent = data.beforeW;
                finalWeight.textContent = data.afterW;
                testimonialPara.textContent = `"${data.text}"`;

                // Reset slider
                sliderInput.value = 50;
                afterImageOverlay.style.clipPath = `polygon(0 0, 50% 0, 50% 100%, 0 100%)`;
                handlerBar.style.left = `50%`;
            }
        });
    });
});
