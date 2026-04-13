'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { myths } from '@/content/chapters';

export default function MythShatter() {
  const [shattered, setShattered] = useState<Set<number>>(new Set());
  const [score, setScore] = useState(0);

  function shatter(index: number) {
    if (shattered.has(index)) return;
    setShattered((prev) => new Set(prev).add(index));
    setScore((s) => s + 100);
  }

  return (
    <div className="flex flex-col gap-4 my-8">
      <div className="flex justify-between items-center mb-2">
        <p className="text-sm text-muted">Разбей блоки с мифами!</p>
        <p className="text-[10px] text-muted">SCORE: {score}</p>
      </div>
      {myths.map((m, i) => (
        <motion.button
          key={i}
          onClick={() => shatter(i)}
          className={`w-full text-left px-5 py-4 pixel-border transition-all relative overflow-hidden ${
            shattered.has(i) ? 'bg-mario-green' : 'bg-muted text-mario-brown'
          }`}
          whileTap={!shattered.has(i) ? { y: -6 } : {}}
        >
          <AnimatePresence mode="wait">
            {!shattered.has(i) ? (
              <motion.div
                key="myth"
                exit={{ opacity: 0, y: -20 }}
                className="flex items-center gap-3"
              >
                <span className="w-7 h-7 bg-background/30 pixel-border flex items-center justify-center text-xs font-bold shrink-0">?</span>
                <span className="text-sm font-bold">{m.myth}</span>
              </motion.div>
            ) : (
              <motion.div
                key="truth"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3"
              >
                <span className="w-7 h-7 bg-muted pixel-border flex items-center justify-center text-xs font-bold text-mario-brown shrink-0">★</span>
                <div>
                  <span className="text-accent font-bold line-through block mb-1 text-sm">
                    {m.myth}
                  </span>
                  <span className="text-foreground text-sm">{m.truth}</span>
                </div>
                <motion.span
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.8 }}
                  className="text-muted text-[10px] font-bold absolute right-4 top-2"
                >
                  +100
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      ))}
    </div>
  );
}
