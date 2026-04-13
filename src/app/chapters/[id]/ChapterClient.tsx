'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { chapters } from '@/content/chapters';
import { getState, setState } from '@/lib/store';
import { Trigger } from '@/lib/types';
import ProgressBar from '@/components/ui/ProgressBar';
import MythQuiz from '@/components/chapters/MythQuiz';
import StressToolkit from '@/components/chapters/StressToolkit';
import ActivityDeck from '@/components/chapters/ActivityDeck';
import HealingTimeline from '@/components/chapters/HealingTimeline';
import BodyScan from '@/components/chapters/BodyScan';
import CravingSimulator from '@/components/chapters/CravingSimulator';
import Link from 'next/link';

function Interaction({ type, trigger }: { type: string; trigger: Trigger }) {
  if (type === 'myths') return <MythQuiz />;
  if (type === 'healing') return <HealingTimeline />;
  if (type === 'exercises') {
    if (trigger === 'stress') {
      return (
        <div className="space-y-6 sm:space-y-8">
          <StressToolkit />
          <div>
            <h3 className="text-muted font-bold mb-3 text-[8px] sm:text-[10px]">🌊 СИМУЛЯТОР ТЯГИ</h3>
            <CravingSimulator />
          </div>
        </div>
      );
    }
    if (trigger === 'boredom') {
      return (
        <div className="space-y-6 sm:space-y-8">
          <ActivityDeck />
          <div>
            <h3 className="text-muted font-bold mb-3 text-[8px] sm:text-[10px]">🧘 СКАНИРОВАНИЕ ТЕЛА</h3>
            <BodyScan />
          </div>
          <div>
            <h3 className="text-muted font-bold mb-3 text-[8px] sm:text-[10px]">🌊 СИМУЛЯТОР ТЯГИ</h3>
            <CravingSimulator />
          </div>
        </div>
      );
    }
    return (
      <div className="space-y-6 sm:space-y-8">
        <div>
          <h3 className="text-accent font-bold mb-3 text-[8px] sm:text-[10px]">🍄 АНТИСТРЕСС</h3>
          <StressToolkit />
        </div>
        <div>
          <h3 className="text-accent font-bold mb-3 text-[8px] sm:text-[10px]">⭐ АНТИСКУКА</h3>
          <ActivityDeck />
        </div>
        <div>
          <h3 className="text-muted font-bold mb-3 text-[8px] sm:text-[10px]">🧘 СКАНИРОВАНИЕ ТЕЛА</h3>
          <BodyScan />
        </div>
        <div>
          <h3 className="text-muted font-bold mb-3 text-[8px] sm:text-[10px]">🌊 СИМУЛЯТОР ТЯГИ</h3>
          <CravingSimulator />
        </div>
      </div>
    );
  }
  return null;
}

export default function ChapterClient() {
  const params = useParams();
  const router = useRouter();
  const [trigger, setTrigger] = useState<Trigger>('both');
  const [mounted, setMounted] = useState(false);

  const id = Number(params.id);
  const chapter = chapters.find((c) => c.id === id);
  const chapterIndex = chapters.findIndex((c) => c.id === id);

  useEffect(() => {
    const state = getState();
    if (!state.trigger) {
      router.push('/quiz');
      return;
    }
    setTrigger(state.trigger);
    setState({ currentChapter: id });
    setMounted(true);
  }, [id, router]);

  if (!chapter || !mounted) return null;

  const variant = chapter.triggerVariants?.[trigger] ?? chapter.triggerVariants?.both;
  const paragraphs = [
    ...chapter.paragraphs,
    ...(variant?.paragraphs ?? []),
  ];

  const prevChapter = chapterIndex > 0 ? chapters[chapterIndex - 1] : null;
  const nextChapter = chapterIndex < chapters.length - 1 ? chapters[chapterIndex + 1] : null;

  return (
    <>
      <ProgressBar current={id} />
      <main className="flex-1 flex flex-col items-center px-4 sm:px-6 pt-12 sm:pt-14 pb-20 sm:pb-24 min-h-[100dvh] relative">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-2xl"
        >
          <p className="text-muted text-[8px] sm:text-[10px] tracking-[0.2em] uppercase mb-1 sm:mb-2">
            WORLD 1-{id}
          </p>
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2 leading-snug drop-shadow-[2px_2px_0_rgba(0,0,0,0.4)]">
            {chapter.title}
          </h1>
          <p className="text-xs sm:text-sm text-muted mb-5 sm:mb-8">{chapter.subtitle}</p>

          <div className="space-y-3 sm:space-y-4">
            {paragraphs.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.3 }}
                className="bg-card/50 pixel-border p-3 sm:p-4"
              >
                <p className="text-xs sm:text-sm leading-relaxed">
                  {p}
                </p>
              </motion.div>
            ))}
          </div>

          {chapter.interaction && (
            <Interaction type={chapter.interaction} trigger={trigger} />
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 sm:mt-12 pt-4 sm:pt-6 border-t-4 border-mario-green gap-2">
            {prevChapter ? (
              <Link
                href={`/chapters/${prevChapter.id}`}
                className="text-xs sm:text-sm text-muted hover:text-foreground transition-colors shrink-0"
              >
                ◀ {prevChapter.title}
              </Link>
            ) : (
              <div />
            )}
            {nextChapter ? (
              <Link
                href={`/chapters/${nextChapter.id}`}
                className="bg-mario-green pixel-border px-4 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] font-bold hover:brightness-110 transition-all uppercase shrink-0"
              >
                {nextChapter.title} ▶
              </Link>
            ) : (
              <Link
                href="/finale"
                className="bg-accent pixel-border px-4 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] font-bold hover:bg-accent-dim transition-colors uppercase shrink-0"
              >
                🏆 ФИНАЛ ▶
              </Link>
            )}
          </div>
        </motion.article>

        <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-12 ground-blocks border-t-4 border-black" />
      </main>
    </>
  );
}
