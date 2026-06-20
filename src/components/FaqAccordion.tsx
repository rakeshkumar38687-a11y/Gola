import { useState } from 'react';
import { FAQS } from '../data';

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto" id="faqs-accordion">
      {FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className={`border rounded-xl transition-all duration-300 backdrop-blur-sm overflow-hidden ${
              isOpen
                ? 'bg-stone-900/80 border-gold-400/30 shadow-[0_4px_15px_rgba(193,143,47,0.05)]'
                : 'bg-stone-950/20 border-stone-800/80 hover:border-stone-700'
            }`}
          >
            <button
              onClick={() => toggleFaq(faq.id)}
              className="w-full flex justify-between items-center text-left p-5 font-display md:text-md text-sm font-semibold text-white focus:outline-none"
              aria-expanded={isOpen}
            >
              <span>{faq.question}</span>
              <span
                className={`ml-4 w-6 h-6 flex items-center justify-center rounded-full border text-xs transition-transform duration-300 ${
                  isOpen
                    ? 'border-gold-500 bg-gold-500/10 text-gold-400 rotate-180'
                    : 'border-stone-750 bg-stone-900 text-stone-400'
                }`}
              >
                ▼
              </span>
            </button>
            
            <div
              className={`transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-[300px] border-t border-stone-800' : 'max-h-0'
              } overflow-hidden`}
            >
              <div className="p-5 text-stone-400 md:text-sm text-xs leading-relaxed font-sans">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
