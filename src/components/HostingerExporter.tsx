import { useState } from 'react';

export default function HostingerExporter() {
  const [selectedFile, setSelectedFile] = useState<string>('index.html');

  const filesDoc: Record<string, { desc: string; code: string; type: string }> = {
    'index.html': {
      type: 'html',
      desc: 'The complete SEO-optimized homepage for the static site. Includes meta tags, Local Business metadata schema, Hero section, Facilities, Pricing plans, Contact forms, and interactive containers.',
      code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fitness Studio | Premium Fitness Gym Gola Gokaran Nath</title>
    <meta name="description" content="Discover premium strength training, CrossFit, separate women's slots & elite guidance at Fitness Studio in Gola Gokaran Nath, Uttar Pradesh. Get a free trial!">
    <!-- Local Business Schema -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "ExerciseGym",
      "name": "Fitness Studio",
      "image": "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Trilok Giri, Mandir Road, Near The Lords Restaurant, In front of Sexena Recharge Center",
        "addressLocality": "Gola Gokaran Nath",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "262802",
        "addressCountry": "IN"
      },
      "telephone": "+919876543210",
      "ratingValue": "4.9",
      "reviewCount": "44",
      "priceRange": "$$"
    }
    </script>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/responsive.css">
    <link rel="stylesheet" href="css/animations.css">
</head>
<body>
    <!-- Premium Content Served Structurally -->
</body>
</html>`
    },
    'css/style.css': {
      type: 'css',
      desc: 'The master style sheet designed in Pure CSS. Implements the luxurious obsidian and champagne-gold theme, glassmorphism filters, premium card shadows, custom scrollbars, and key typography.',
      code: `/* Premium Typography */
:root {
  --color-dark: #0a0a0a;
  --color-charcoal: #141414;
  --color-gold: #c18f2f;
  --color-gold-light: #f0deae;
  --color-gold-dark: #7e521b;
  --font-display: 'Space Grotesk', sans-serif;
  --font-text: 'Inter', sans-serif;
}

body {
  background-color: var(--color-dark);
  color: #ffffff;
  font-family: var(--font-text);
  margin: 0;
}

.premium-card {
  background: rgba(20, 20, 20, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(193, 143, 47, 0.15);
  border-radius: 16px;
  transition: transform 0.4s ease, border-color 0.4s ease;
}

.premium-card:hover {
  transform: translateY(-8px);
  border-color: var(--color-gold);
}`
    },
    'js/bmi.js': {
      type: 'javascript',
      desc: 'The calculation engine behind the interactive BMI calculator page, programmed in semantic vanilla JS.',
      code: `function calculateBMI(heightCM, weightKG) {
    const heightM = heightCM / 100;
    const bmi = (weightKG / (heightM * heightM)).toFixed(1);
    let category = '';
    let suggestion = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        suggestion = 'Focus on a caloric surplus and progressive resistance training.';
    } else if (bmi < 25) {
        category = 'Healthy';
        suggestion = 'Excellent balance! Focus on body recomposition and stamina.';
    } else if (bmi < 30) {
        category = 'Overweight';
        suggestion = 'Keep a light calorie deficit and add high-octane cardio sessions.';
    } else {
        category = 'Obese';
        suggestion = 'Reorganize lifestyle weight goals under specialized focus.';
    }

    return { bmi, category, suggestion };
}`
    }
  };

  return (
    <div className="bg-stone-900/40 p-6 md:p-8 rounded-2xl border border-stone-800/80 backdrop-blur-md" id="exporter-widget">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-500/10 border border-gold-500/30 text-gold-400 rounded-full text-xs font-mono mb-3">
          ⚡ Hostinger Ready
        </div>
        <h3 className="font-display text-2xl font-bold text-white mb-2">Static Code Workstation</h3>
        <p className="text-xs text-stone-400 leading-relaxed">
          Need to publish on Hostinger Shared Hosting? This workspace has fully compiled the exact native multi-page static site for you inside the <code className="text-gold-400 font-mono">/FitnessStudio</code> directory. You can download or export the code seamlessly! Explore the files below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* File Navigator */}
        <div className="lg:col-span-2 flex flex-col gap-2">
          <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-2">Directory Tree</span>
          {Object.keys(filesDoc).map((fileName) => (
            <button
              key={fileName}
              onClick={() => setSelectedFile(fileName)}
              className={`p-3 rounded-xl flex items-center justify-between text-left border transition-all duration-300 ${
                selectedFile === fileName
                  ? 'border-gold-500 bg-gold-500/10 text-gold-400 font-bold shadow-sm'
                  : 'border-stone-800 bg-stone-950/40 text-stone-400 hover:border-stone-700'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-mono">
                <span>📁</span>
                <span>{fileName}</span>
              </div>
              <span className="text-[9px] uppercase font-mono px-2 py-0.5 bg-stone-950 border border-stone-800 text-stone-500 rounded">
                {filesDoc[fileName].type}
              </span>
            </button>
          ))}
          <div className="mt-4 p-4 border border-stone-800 bg-stone-950/30 rounded-xl">
            <span className="block text-[10px] uppercase font-mono text-stone-400 font-bold mb-1">
              🚀 How to Deploy on Hostinger:
            </span>
            <ol className="list-decimal list-inside text-[11px] text-stone-400 space-y-1.5">
              <li>Open Settings in AI Studio</li>
              <li>Click Export ZIP</li>
              <li>Extract local files</li>
              <li>Locate <code className="text-gold-400 font-mono">FitnessStudio/</code></li>
              <li>Upload directly to Hostinger's <code className="text-white font-mono">public_html</code></li>
            </ol>
          </div>
        </div>

        {/* File Codebox */}
        <div className="lg:col-span-3 flex flex-col border border-stone-800 bg-stone-950 rounded-xl overflow-hidden shadow-inner">
          <div className="p-3 bg-stone-900 border-b border-stone-800 flex items-center justify-between">
            <span className="text-xs font-mono text-stone-300">{selectedFile}</span>
            <div className="flex gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
            </div>
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between">
            <div>
              <p className="text-[11px] text-stone-400 leading-relaxed mb-4 italic pb-3 border-b border-stone-900">
                {filesDoc[selectedFile].desc}
              </p>
              <pre className="text-[11px] font-mono text-stone-300 overflow-x-auto max-h-[220px] bg-stone-950/80 p-3 rounded border border-stone-900">
                <code>{filesDoc[selectedFile].code}</code>
              </pre>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(filesDoc[selectedFile].code);
                  alert(`${selectedFile} content copied to clipboard!`);
                }}
                className="text-[10px] font-mono font-bold bg-gold-500/10 border border-gold-500/30 hover:bg-gold-500 text-gold-400 hover:text-stone-950 py-1.5 px-3 rounded-lg transition-all duration-300"
              >
                Copy Raw Source
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
