'use client';

import { chapters } from '@/content/chapters';

export default function ProgressBar({ current }: { current: number }) {
  const total = chapters.length;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 px-3 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between text-[7px] sm:text-[8px]">
      <span>🍄 x3</span>
      <span className="text-muted">W 1-{current}</span>
      <div className="flex items-center gap-0.5 sm:gap-1">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={i < current ? 'text-muted' : 'text-foreground/30'}
          >
            {i < current ? '★' : '☆'}
          </span>
        ))}
      </div>
    </div>
  );
}
