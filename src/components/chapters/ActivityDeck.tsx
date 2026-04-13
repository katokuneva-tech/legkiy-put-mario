'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { replacementActivities } from '@/content/chapters';

export default function ActivityDeck() {
  const [current, setCurrent] = useState(0);

  function next() {
    setCurrent((c) => (c + 1) % replacementActivities.length);
  }

  const activity = replacementActivities[current];

  return (
    <div className="flex flex-col items-center my-8 gap-6">
      <p className="text-sm text-center max-w-sm">
        Тяга длится 3-5 минут. Вот что реально работает вместо сигареты — нажмите на блок:
      </p>

      <AnimatePresence mode="wait">
        <motion.button
          key={current}
          onClick={next}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.25 }}
          className="w-full max-w-sm bg-muted pixel-border p-6 text-center text-mario-brown hover:brightness-110 transition-all"
          whileTap={{ y: -6 }}
        >
          <div className="w-12 h-12 bg-background/30 pixel-border flex items-center justify-center text-lg font-bold mx-auto mb-3">{activity.icon}</div>
          <h3 className="text-xs font-bold mb-3">{activity.title}</h3>
          <p className="text-sm leading-relaxed">{activity.description}</p>
        </motion.button>
      </AnimatePresence>

      <div className="flex gap-1">
        {replacementActivities.map((_, i) => (
          <div
            key={i}
            className={`w-4 h-4 pixel-border text-[6px] flex items-center justify-center ${
              i === current ? 'bg-accent' : 'bg-card'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
