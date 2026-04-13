'use client';

import { motion } from 'framer-motion';
import { healingTimeline } from '@/content/chapters';

const levelIcons = ['🍄', '⭐', '🔥', '❄️', '🏁', '1UP', '🏆', '👑'];

export default function HealingTimeline() {
  return (
    <div className="my-8">
      <p className="text-[10px] text-muted mb-4">LEVEL UP!</p>
      <div className="flex flex-col gap-3">
        {healingTimeline.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            viewport={{ once: true }}
            className="flex items-start gap-3 bg-card pixel-border p-4"
          >
            <div className="w-10 h-10 bg-muted pixel-border flex items-center justify-center shrink-0 text-sm font-bold text-mario-brown">
              {levelIcons[i] || '⭐'}
            </div>
            <div>
              <div className="text-muted font-bold text-[10px] mb-1">{item.time}</div>
              <div className="text-sm leading-relaxed">{item.text}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
