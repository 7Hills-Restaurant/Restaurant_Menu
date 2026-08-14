import React, { useEffect, useState } from 'react';

// --- Active promotions ---
// All promos rotate in the banner, one at a time, every ROTATE_INTERVAL_MS.
// To add/remove an offer, just edit this list.
interface Promo {
  id: string;
  emoji: string;
  text: string;
}

const PROMOS: Promo[] = [
  {
    id: 'independence-day-2026',
    emoji: '🇮🇳',
    text: 'Independence Day Special — 10% OFF on Dine-In, 15 August only!',
  },
  {
    id: 'anniversary-2026',
    emoji: '🎉',
    text: '1st Anniversary Celebration — 10% OFF on our À La Carte Menu, 17–22 August!',
  },
];

const ROTATE_INTERVAL_MS = 5000;

const PromoBanner: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed || PROMOS.length < 2) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROMOS.length);
    }, ROTATE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [dismissed]);

  if (dismissed) {
    return null;
  }

  const promo = PROMOS[activeIndex];

  return (
    <div className="relative flex items-center justify-center gap-2 px-4 py-3 overflow-hidden text-sm font-bold text-center text-orange-900 bg-yellow-400 sm:text-base">
      <span key={promo.id} className="flex items-center justify-center gap-2 animate-fade-in">
        <span aria-hidden="true">{promo.emoji}</span>
        <span>{promo.text}</span>
        <span aria-hidden="true">{promo.emoji}</span>
      </span>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss offer"
        className="absolute p-1 leading-none -translate-y-1/2 rounded-full right-2 top-1/2 hover:bg-yellow-500"
      >
        ✕
      </button>
    </div>
  );
};

export default PromoBanner;
