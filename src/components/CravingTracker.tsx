'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getState, logCraving } from '@/lib/store';
import { replacementActivities } from '@/content/chapters';

const quickExercises = [
  { icon: '🍄', title: 'Дыхание 4-7-8', steps: ['Вдох 4 сек', 'Задержка 7 сек', 'Выдох 8 сек'], duration: 19 },
  { icon: '⭐', title: '20 приседаний', steps: ['Встань', 'Сделай 20 приседаний', 'Тяга уйдёт к 15-му'], duration: 30 },
  { icon: '❄️', title: 'Холодная вода', steps: ['Умойся ледяной водой', 'Или приложи лёд к запястьям', 'Нырятельный рефлекс сработает'], duration: 15 },
  { icon: '🔥', title: '60 сек планки', steps: ['Встань в планку', 'Держи', 'Тело забудет про тягу'], duration: 60 },
  { icon: '💪', title: 'Сожми-разожми', steps: ['Сожми кулаки на 5 сек', 'Резко разожми', 'Повтори 5 раз'], duration: 25 },
];

export default function CravingTracker() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<'start' | 'exercise' | 'countdown' | 'result'>('start');
  const [timer, setTimer] = useState(180); // 3 minutes
  const [exercise, setExercise] = useState(quickExercises[0]);
  const [stats, setStats] = useState({ total: 0, survived: 0 });

  useEffect(() => {
    const state = getState();
    const total = state.cravingLogs.length;
    const survived = state.cravingLogs.filter(l => l.survived).length;
    setStats({ total, survived });
  }, [open]);

  useEffect(() => {
    if (phase !== 'countdown') return;
    if (timer <= 0) {
      setPhase('result');
      return;
    }
    const t = setTimeout(() => setTimer(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timer]);

  function handleCraving() {
    setOpen(true);
    setPhase('start');
    // Pick random exercise
    setExercise(quickExercises[Math.floor(Math.random() * quickExercises.length)]);
  }

  function startCountdown() {
    setPhase('countdown');
    setTimer(180);
  }

  function startExercise() {
    setPhase('exercise');
  }

  function logResult(survived: boolean) {
    logCraving({
      timestamp: new Date().toISOString(),
      survived,
      exerciseUsed: exercise.title,
    });
    setStats(prev => ({
      total: prev.total + 1,
      survived: survived ? prev.survived + 1 : prev.survived,
    }));
    setPhase('result');
  }

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={handleCraving}
        className="fixed bottom-16 sm:bottom-20 right-3 sm:right-4 z-50 w-14 h-14 sm:w-16 sm:h-16 bg-accent pixel-border flex items-center justify-center text-lg hover:bg-accent-dim transition-colors"
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🚨
      </motion.button>

      {/* Badge */}
      {stats.survived > 0 && (
        <div className="fixed bottom-[104px] sm:bottom-[120px] right-3 sm:right-4 z-50 bg-mario-green pixel-border px-2 py-1 text-[7px] font-bold text-center pointer-events-none">
          {stats.survived}W
        </div>
      )}

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="bg-background pixel-border p-5 sm:p-6 w-full max-w-sm"
            >
              {phase === 'start' && (
                <div className="text-center space-y-4">
                  <p className="text-lg">🚨</p>
                  <h3 className="text-xs font-bold">ХОЧЕТСЯ КУРИТЬ?</h3>
                  <p className="text-xs leading-relaxed">
                    Тяга — это волна. Она пройдёт через 3 минуты.
                    Давай переждём вместе.
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      onClick={startExercise}
                      className="bg-mario-green pixel-border px-4 py-3 text-[10px] font-bold hover:brightness-110 transition-all uppercase"
                    >
                      {exercise.icon} {exercise.title}
                    </button>
                    <button
                      onClick={startCountdown}
                      className="bg-card pixel-border px-4 py-3 text-[10px] font-bold hover:brightness-110 transition-all uppercase"
                    >
                      ⏱️ ПРОСТО ТАЙМЕР 3 МИН
                    </button>
                  </div>
                  {stats.total > 0 && (
                    <p className="text-[8px] text-muted">
                      Статистика: {stats.survived}/{stats.total} тяг побеждено
                    </p>
                  )}
                </div>
              )}

              {phase === 'exercise' && (
                <div className="text-center space-y-4">
                  <p className="text-2xl">{exercise.icon}</p>
                  <h3 className="text-xs font-bold">{exercise.title}</h3>
                  <div className="space-y-2">
                    {exercise.steps.map((step, i) => (
                      <div key={i} className="bg-card/50 pixel-border p-2 text-xs">
                        {step}
                      </div>
                    ))}
                  </div>
                  <p className="text-[8px] text-muted">~{exercise.duration} сек</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => logResult(true)}
                      className="bg-mario-green pixel-border px-3 py-3 text-[10px] font-bold hover:brightness-110 transition-all uppercase"
                    >
                      ⭐ ТЯГА УШЛА!
                    </button>
                    <button
                      onClick={() => logResult(false)}
                      className="bg-card pixel-border px-3 py-3 text-[10px] font-bold hover:brightness-110 transition-all"
                    >
                      😔 Не помогло
                    </button>
                  </div>
                </div>
              )}

              {phase === 'countdown' && (
                <div className="text-center space-y-4">
                  <p className="text-[10px] text-muted">ТЯГА ПРОЙДЁТ ЧЕРЕЗ</p>
                  <div className="w-24 h-24 bg-muted pixel-border flex items-center justify-center mx-auto">
                    <span className="text-xl font-bold text-mario-brown">
                      {minutes}:{seconds.toString().padStart(2, '0')}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-3 bg-card pixel-border overflow-hidden">
                    <div
                      className="h-full bg-mario-green transition-all duration-1000"
                      style={{ width: `${((180 - timer) / 180) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs leading-relaxed">
                    {timer > 120
                      ? 'Дыши глубоко. Ты сильнее этой волны.'
                      : timer > 60
                      ? 'Пик проходит. Держись, уже легче.'
                      : 'Почти всё! Тяга отступает.'}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => logResult(true)}
                      className="bg-mario-green pixel-border px-3 py-3 text-[10px] font-bold hover:brightness-110 transition-all uppercase"
                    >
                      ⭐ СПРАВИЛСЯ!
                    </button>
                    <button
                      onClick={() => logResult(false)}
                      className="bg-card pixel-border px-3 py-3 text-[10px] font-bold hover:brightness-110 transition-all"
                    >
                      😔 Закурил
                    </button>
                  </div>
                </div>
              )}

              {phase === 'result' && (
                <div className="text-center space-y-4">
                  <motion.p
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-3xl"
                  >
                    {stats.survived > 0 && stats.total > 0 && stats.survived === stats.total ? '🏆' : '💪'}
                  </motion.p>
                  <div className="bg-card pixel-border p-3">
                    <p className="text-[8px] text-muted mb-1">БИТВЫ С ТЯГОЙ</p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="text-sm font-bold text-mario-green">{stats.survived}</p>
                        <p className="text-[7px] text-muted">ПОБЕД</p>
                      </div>
                      <div>
                        <p className="text-sm font-bold">{stats.total}</p>
                        <p className="text-[7px] text-muted">ВСЕГО</p>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-muted">
                          {stats.total > 0 ? Math.round((stats.survived / stats.total) * 100) : 0}%
                        </p>
                        <p className="text-[7px] text-muted">WIN RATE</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Close button */}
              <button
                onClick={() => setOpen(false)}
                className="mt-4 w-full bg-card/50 pixel-border px-4 py-2 text-[10px] text-muted hover:text-foreground transition-colors"
              >
                ✕ ЗАКРЫТЬ
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
