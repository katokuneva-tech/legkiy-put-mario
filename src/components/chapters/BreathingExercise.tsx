'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const phases = [
  { label: 'Вдохните', duration: 4, emoji: '🍄' },
  { label: 'Задержите', duration: 7, emoji: '⭐' },
  { label: 'Выдохните', duration: 8, emoji: '🔥' },
];

export default function BreathingExercise() {
  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [countdown, setCountdown] = useState(0);

  const totalCycles = 3;
  const phase = phases[phaseIndex];

  const startExercise = useCallback(() => {
    setRunning(true);
    setPhaseIndex(0);
    setCycle(0);
    setCountdown(phases[0].duration);
  }, []);

  useEffect(() => {
    if (!running) return;
    if (countdown <= 0) {
      const nextPhase = phaseIndex + 1;
      if (nextPhase < phases.length) {
        setPhaseIndex(nextPhase);
        setCountdown(phases[nextPhase].duration);
      } else {
        const nextCycle = cycle + 1;
        if (nextCycle < totalCycles) {
          setCycle(nextCycle);
          setPhaseIndex(0);
          setCountdown(phases[0].duration);
        } else {
          setRunning(false);
        }
      }
      return;
    }
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [running, countdown, phaseIndex, cycle]);

  const scale = running
    ? phase.label === 'Вдохните' ? 1.5 : phase.label === 'Выдохните' ? 0.7 : 1.2
    : 1;

  return (
    <div className="flex flex-col items-center my-8 gap-6">
      <p className="text-sm text-center max-w-sm">
        Техника дыхания 4-7-8: активирует парасимпатику и реально снижает тягу. Это то, что сигарета обещает, но не может дать.
      </p>

      <motion.div
        className="w-32 h-32 bg-muted pixel-border flex items-center justify-center"
        animate={{ scale }}
        transition={{ duration: running ? phase.duration : 0.3, ease: 'easeInOut' }}
      >
        {running ? (
          <div className="text-center text-mario-brown">
            <div className="text-3xl mb-1">{phase.emoji}</div>
            <div className="text-2xl font-bold">{countdown}</div>
            <div className="text-xs font-bold">{phase.label}</div>
          </div>
        ) : (
          <div className="text-center text-mario-brown">
            <div className="text-3xl">❓</div>
            <div className="text-[8px] mt-1">{cycle >= totalCycles ? 'CLEAR!' : '4-7-8'}</div>
          </div>
        )}
      </motion.div>

      {running && (
        <p className="text-[10px] text-muted">
          Раунд {cycle + 1} / {totalCycles}
        </p>
      )}

      {!running && (
        <button
          onClick={startExercise}
          className="px-6 py-3 bg-accent pixel-border text-[10px] font-bold hover:bg-accent-dim transition-colors uppercase"
        >
          {cycle >= totalCycles ? '🔄 REPEAT' : '▶ START'}
        </button>
      )}
    </div>
  );
}
