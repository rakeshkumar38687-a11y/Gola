/* ==========================================================================
   FITNESS STUDIO - BMI CALCULATION ENGINE (HOSTINGER COMPATIBLE)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const heightSlider = document.getElementById('bmi-height');
    const weightSlider = document.getElementById('bmi-weight');
    const heightVal = document.getElementById('height-value');
    const weightVal = document.getElementById('weight-value');
    const calcBtn = document.getElementById('calculate-bmi-btn');
    const bmiResultBox = document.getElementById('bmi-result-card');

    if (heightSlider && heightVal) {
        heightSlider.addEventListener('input', (e) => {
            heightVal.textContent = e.target.value;
        });
    }

    if (weightSlider && weightVal) {
        weightSlider.addEventListener('input', (e) => {
            weightVal.textContent = e.target.value;
        });
    }

    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const h = parseFloat(heightSlider.value) / 100; // to meters
            const w = parseFloat(weightSlider.value);
            const gender = document.querySelector('.gender-btn.active')?.dataset.gender || 'male';

            if (!h || !w) return;

            const bmi = parseFloat((w / (h * h)).toFixed(1));
            let category = '';
            let suggestion = '';
            let colorClass = '';

            if (bmi < 18.5) {
                category = 'Underweight';
                suggestion = 'Focus on a clean caloric energy surplus and progressive compound weight lifting with heavy bars. Get custom diet assistance from Pooja Saxena.';
                colorClass = 'bmi-blue';
            } else if (bmi < 25) {
                category = 'Healthy WeightScale';
                suggestion = 'Excellent balance index! Maintain current metabolic rates. Engage on CrossFit circuits and heavy strength training with Vikram Rathore for stamina.';
                colorClass = 'bmi-green';
            } else if (bmi < 30) {
                category = 'Overweight';
                suggestion = 'Aim for light caloric deficits. Combine compound exercises with 30-40 minutes in our Cardio tracker zone. Speak with coach Vikram Rathore.';
                colorClass = 'bmi-yellow';
            } else {
                category = 'Obese Level';
                suggestion = 'High restoration advised. Start low impact treadmill walk segments, focus heavily on sleep cycles, and discard synthetic processed starches.';
                colorClass = 'bmi-red';
            }

            if (bmiResultBox) {
                bmiResultBox.className = `bmi-result-box ${colorClass}`;
                bmiResultBox.style.display = 'block';
                bmiResultBox.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 15px; margin-bottom: 15px;">
                        <div>
                            <span style="font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255,255,255,0.6);">Your BMI Score</span>
                            <span style="font-size: 2rem; font-weight: 800; font-family: 'Space Grotesk', sans-serif; display: block; color: #ffffff;">${bmi}</span>
                        </div>
                        <div style="text-align: right;">
                            <span style="font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255,255,255,0.6);">Physiological Scale</span>
                            <span style="font-size: 1rem; font-weight: 700; color: #ffffff; display: block; text-transform: uppercase;">${category}</span>
                        </div>
                    </div>
                    <p style="font-size: 0.75rem; color: rgba(255,255,255,0.9); margin-top: 10px; line-height: 1.5;">
                        <strong style="color: #ffffff;">Guideline advice:</strong> ${suggestion}
                    </p>
                `;
            }
        });
    }

    // Gender Selection buttons toggle
    const genderBtns = document.querySelectorAll('.gender-btn');
    genderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            genderBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});
