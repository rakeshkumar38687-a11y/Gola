# Fitness Studio Website Deployment Handbook

Congratulations! This package is engineered specifically for direct premium performance on Hostinger Shared Hosting. It contains **no complex bundlers**, **no heavy libraries**, and requires **no NodeJS runtime**. It is lightweight, fast-loading, highly structured, and runs on pure native HTML5, CSS3, and Vanilla JavaScript.

## 📁 Package Directory Tree
```text
FitnessStudio/
├── index.html          - Main landing (SEO-ready, Schema marked)
├── about.html          - History, mission, and company certificates
├── facilities.html     - Training zones and separate ladies slot structures
├── membership.html     - Pricing cards detailing all subscription tiers
├── trainers.html       - Trainer expertise panels and credentials
├── gallery.html        - Photo display matching categories with lightbox
├── blog.html           - Articles table of content
├── blog-single.html    - Dynamic, param-driven reading view (e.g., ?id=1)
├── contact.html        - Embedded Google Map coordinates and feedback forms
│
├── css/
│   ├── style.css       - Obsidian and Champagne gold theme metrics
│   ├── responsive.css  - High range columns scaling overrides
│   └── animations.css  - Pure CSS translation reveals and transitions
│
├── js/
│   ├── main.js         - Header scroll monitors, mobile drawer & accordions
│   ├── slider.js       - Drag before/after vector comparison controller
│   ├── gallery.js      - Image tags category sorter and lightbox hooks
│   ├── bmi.js          - User body stature evaluator and fitness guide
│   └── form.js         - Trial passes, contact inputs, and newsletter forms
│
├── sitemap.xml         - Search engine crawlers index map
└── robots.txt          - Robot crawlers access permissions instructions
```

## 🚀 Speed-Run to Hostinger
1. **Access control panel**: Log into your **hPanel** at Hostinger (https://hpanel.hostinger.com).
2. **Access files**: Go into **Files -> File Manager**. Open the default directory called `public_html`.
3. **Upload Files**:
   * You can drag and drop the folders (`css`, `js`) and the files (`index.html`, etc.) directly into `public_html`.
   * *Alternatively*: Compress this entire `FitnessStudio/` folder into a standard ZIP archive file, upload it to `public_html` via hPanel, and use Hostinger's built-in **Extract** utility button.
4. **Instant Test**: Open your registered domain (e.g. `https://yourdomain.com`). The site will immediately be active and fully animated!

## ⭐ Advanced Biometric Systems Built In
* **Responsive BMI calculator (`js/bmi.js`)**: Mathematically maps BMI scales and matches specific advice metrics by Vikram Rathore and Pooja Saxena.
* **Before / After Clipping comparison (`js/slider.js`)**: Realizes zero-frame interactive visual transformations. Calculates mouse coordinates to update a polygon CSS clip-path mask.
* **Parameter Reading blog (`blog-single.html`)**: Uses Javascript's `window.location.search` to fetch query parameters and dynamically inject articles, preventing directory clutter.
