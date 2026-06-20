import React, { useState } from 'react';
import { TRANSFORMATIONS } from '../data';

export default function TransformationSlider() {
  const [activeStory, setActiveStory] = useState<number>(0);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage

  const current = TRANSFORMATIONS[activeStory];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(parseFloat(e.target.value));
  };

  return (
    <div className="bg-stone-900/60 p-6 md:p-8 rounded-2xl border border-stone-800/80 backdrop-blur-md" id="transformations-container">
      <div className="flex flex-col lg:flex-row gap-8 items-center">
        {/* Story details */}
        <div className="w-full lg:w-1/2">
          <div className="flex gap-2 mb-4">
            {TRANSFORMATIONS.map((story, idx) => (
              <button
                key={story.id}
                onClick={() => {
                  setActiveStory(idx);
                  setSliderPosition(50);
                }}
                className={`py-2 px-4 rounded-full text-xs font-mono transition-all duration-300 border ${
                  activeStory === idx
                    ? 'bg-gold-500/10 border-gold-500 text-gold-400 font-bold'
                    : 'bg-stone-950/40 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                Story {idx + 1}: {story.name}
              </button>
            ))}
          </div>

          <h3 className="font-display text-2xl font-bold text-white mb-2">{current.name}</h3>
          <div className="flex gap-4 mb-4 text-xs font-mono text-gold-400">
            <span>Age: {current.age}</span>
            <span>•</span>
            <span>Duration: {current.duration}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 my-6 py-4 border-y border-stone-800/80 bg-stone-950/20 px-4 rounded-xl">
            <div>
              <span className="block text-[10px] font-mono uppercase text-stone-500">Starting Point</span>
              <span className="text-sm font-bold text-stone-300">{current.beforeWeight}</span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase text-stone-500">Result Unlocked</span>
              <span className="text-sm font-bold text-gold-400">{current.afterWeight}</span>
            </div>
          </div>

          <div className="mb-4">
            <span className="block text-[10px] font-mono uppercase text-gold-500 font-bold mb-1">Target Strategy</span>
            <span className="text-sm text-stone-300 font-medium">{current.goal}</span>
          </div>

          <p className="text-xs text-stone-400 leading-relaxed italic">
            "{current.story}"
          </p>
        </div>

        {/* Before/After Drag Slider */}
        <div className="w-full lg:w-1/2 flex flex-col items-center">
          <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-xl overflow-hidden select-none border border-stone-800 shadow-2xl">
            {/* Before state image */}
            <img
              src={current.beforeImage}
              alt="Before Transformation"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-2 left-2 bg-stone-950/80 backdrop-blur-sm px-3 py-1 rounded text-[10px] font-semibold text-white tracking-wider border border-white/10">
              BEFORE
            </div>

            {/* After state image clipped */}
            <div
              className="absolute inset-x-0 inset-y-0 overflow-hidden select-none pointer-events-none"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <img
                src={current.afterImage}
                alt="After Transformation"
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2 bg-gold-600/90 backdrop-blur-sm px-3 py-1 rounded text-[10px] font-semibold text-white tracking-wider border border-gold-300/20 shadow-lg">
                AFTER
              </div>
            </div>

            {/* Handle Bar */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-gold-400 cursor-ew-resize flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center font-bold text-xs ring-4 ring-stone-950 shadow-xl pointer-events-none">
                ↔
              </div>
            </div>

            {/* Native range input on top for drag tracking */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize accent-gold-500 z-10"
              aria-label="Drag slider to view before and after transformation"
            />
          </div>
          <span className="text-[10px] text-stone-500 font-mono mt-3 uppercase tracking-wider">
            Drag left / right to reveal transformation
          </span>
        </div>
      </div>
    </div>
  );
}
