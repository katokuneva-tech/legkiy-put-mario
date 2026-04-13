'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { getState, setState } from '@/lib/store';
import ProgressBar from '@/components/ui/ProgressBar';
import { chapters } from '@/content/chapters';
import Link from 'next/link';

export default function FinalePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [quitDate, setQuitDate] = useState('');
  const [committed, setCommitted] = useState(false);

  useEffect(() => {
    const state = getState();
    if (!state.trigger) {
      router.push('/quiz');
      return;
    }
    if (state.quitDate) {
      setQuitDate(state.quitDate);
      setCommitted(true);
    }
    setMounted(true);
  }, [router]);

  const [cigarettesPerDay, setCigarettesPerDay] = useState(20);
  const [pricePerPack, setPricePerPack] = useState(250);

  function handleCommit() {
    const date = quitDate || new Date().toISOString().split('T')[0];
    setState({ quitDate: date, completedAt: new Date().toISOString(), cigarettesPerDay, pricePerPack });
    setQuitDate(date);
    setCommitted(true);

    const colors = ['#e52521', '#fbd000', '#43b047', '#049cd8', '#ffffff'];
    confetti({ particleCount: 80, spread: 50, origin: { y: 0.7 }, colors });
    setTimeout(() => confetti({ particleCount: 60, spread: 80, origin: { y: 0.5, x: 0.3 }, colors }), 200);
    setTimeout(() => confetti({ particleCount: 60, spread: 80, origin: { y: 0.5, x: 0.7 }, colors }), 400);
  }

  if (!mounted) return null;

  return (
    <>
      <ProgressBar current={chapters.length + 1} />
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 min-h-[100dvh] text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md relative z-10"
        >
          {!committed ? (
            <>
              <p className="text-muted text-[8px] sm:text-[10px] tracking-[0.2em] uppercase mb-3">
                FINAL BOSS
              </p>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]">
                🏰 GAME CLEAR!
              </h1>
              <div className="bg-card pixel-border p-4 sm:p-6 mb-6">
                <p className="text-xs sm:text-sm leading-relaxed">
                  Вы прошли все уровни! Никотиновый босс побеждён.
                  Свобода ждёт вас. Выберите дату — или начните прямо сейчас.
                </p>
              </div>

              <div className="flex flex-col gap-3 items-center">
                <input
                  type="date"
                  value={quitDate}
                  onChange={(e) => setQuitDate(e.target.value)}
                  className="bg-card pixel-border px-4 sm:px-6 py-3 text-foreground text-xs sm:text-sm text-center focus:outline-none w-full max-w-[220px]"
                />

                <div className="w-full max-w-[280px] space-y-2">
                  <div className="flex items-center gap-2">
                    <label className="text-[8px] text-muted shrink-0 w-28">Сигарет в день:</label>
                    <input
                      type="number"
                      value={cigarettesPerDay}
                      onChange={(e) => setCigarettesPerDay(Number(e.target.value) || 1)}
                      min={1}
                      max={100}
                      className="bg-card pixel-border px-3 py-2 text-foreground text-xs text-center focus:outline-none flex-1"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-[8px] text-muted shrink-0 w-28">Цена пачки ₽:</label>
                    <input
                      type="number"
                      value={pricePerPack}
                      onChange={(e) => setPricePerPack(Number(e.target.value) || 1)}
                      min={1}
                      className="bg-card pixel-border px-3 py-2 text-foreground text-xs text-center focus:outline-none flex-1"
                    />
                  </div>
                </div>

                <button
                  onClick={handleCommit}
                  className="bg-accent pixel-border font-bold px-6 sm:px-8 py-3 sm:py-4 text-[8px] sm:text-[10px] hover:bg-accent-dim active:bg-accent-dim transition-colors uppercase"
                >
                  {quitDate ? '⭐ СОХРАНИТЬ' : '🍄 СЕЙЧАС!'}
                </button>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                className="text-5xl sm:text-6xl mb-3"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 0.5, repeat: 3 }}
              >
                🏆
              </motion.div>

              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]">
                ПОБЕДА!
              </h1>

              <div className="bg-muted pixel-border p-3 sm:p-4 mb-3 text-mario-brown">
                <p className="text-xs mb-1">Дата свободы:</p>
                <p className="text-xs sm:text-sm font-bold">
                  {new Date(quitDate).toLocaleDateString('ru-RU', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>

              <div className="bg-card pixel-border p-4 sm:p-6 mb-4">
                <p className="text-xs sm:text-sm italic leading-relaxed">
                  «Я не бросаю курить — я выбираю свободу.
                  Мне нечего терять. Всё, что я получаю — это моя жизнь обратно.»
                </p>
              </div>

              <div className="bg-card pixel-border p-3 sm:p-4 mb-6">
                <p className="text-[7px] sm:text-[8px] text-muted mb-2">YOUR STATS</p>
                <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                  <div>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted pixel-border flex items-center justify-center mx-auto mb-1 text-sm">🍄</div>
                    <div className="text-[7px] sm:text-[8px]">4 LVL</div>
                  </div>
                  <div>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted pixel-border flex items-center justify-center mx-auto mb-1 text-sm">⭐</div>
                    <div className="text-[7px] sm:text-[8px]">MYTHS</div>
                  </div>
                  <div>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted pixel-border flex items-center justify-center mx-auto mb-1 text-sm">👑</div>
                    <div className="text-[7px] sm:text-[8px]">FREE</div>
                  </div>
                </div>
              </div>

              <Link
                href="/dashboard"
                className="bg-mario-green pixel-border px-6 py-3 text-[10px] font-bold hover:brightness-110 transition-all uppercase block"
              >
                📊 МОЙ ПРОГРЕСС
              </Link>

              <button
                onClick={() => router.push('/chapters/1')}
                className="text-[8px] sm:text-[10px] text-muted hover:text-foreground transition-colors"
              >
                ◀ NEW GAME+
              </button>
            </motion.div>
          )}
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-12 ground-blocks border-t-4 border-black" />
      </main>
    </>
  );
}
