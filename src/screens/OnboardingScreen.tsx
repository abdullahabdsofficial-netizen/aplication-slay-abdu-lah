import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const slides = [
  {
    title: "Discover Streetwear That Defines You",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000",
    description: "Premium quality fabrics met with futuristic designs."
  },
  {
    title: "Premium T-Shirts & Modern Pants",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000",
    description: "Curated collection for the bold and the brave."
  },
  {
    title: "Shop Bold. Dress Better. SLAY.",
    image: "https://images.unsplash.com/photo-1624371414361-e6e0ed2335f6?q=80&w=1000",
    description: "Join the fashion revolution today."
  }
];

export default function OnboardingScreen({ onComplete }: { onComplete?: () => void }) {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (current === slides.length - 1) {
      if (onComplete) onComplete();
      navigate('/login');
    } else {
      setCurrent(prev => prev + 1);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden font-sans">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover grayscale opacity-60 transition-transform duration-[2000ms]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 w-full p-10 z-20 space-y-10">
        <div className="space-y-4">
          <motion.div
            key={`meta-${current}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-mono text-[10px] tracking-[0.4em] text-accent font-black uppercase"
          >
            SLAY PHASE 0{current + 1}
          </motion.div>
          <motion.h2
            key={`title-${current}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl font-black tracking-tighter font-display leading-[0.85] uppercase italic"
          >
            {slides[current].title.split(' ').map((word, i) => (
              <span key={i} className={i === slides[current].title.split(' ').length - 1 ? 'text-accent' : ''}>
                {word}{' '}<br/>
              </span>
            ))}
          </motion.h2>
          <motion.p
            key={`desc-${current}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-sm font-medium leading-relaxed max-w-[280px]"
          >
            {slides[current].description}
          </motion.p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-[1px] transition-all duration-500 ${
                  i === current ? 'w-12 bg-accent' : 'w-4 bg-white/10'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-16 h-16 bg-white rounded-sm flex items-center justify-center text-black active:scale-90 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.1)] group overflow-hidden relative"
          >
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ChevronRight size={32} strokeWidth={3} />
            </motion.div>
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-accent" />
          </button>
        </div>
      </div>
    </div>
  );
}
