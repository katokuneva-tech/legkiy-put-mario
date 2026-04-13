'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

export default function CravingSimulator() {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle');
  const [time, setTime] = useState(0);
  const [waveProgress, setWaveProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [hp, setHp] = useState(100);
  const [wavesDefeated, setWavesDefeated] = useState(0);
  const totalDuration = 180; // 3 minutes in seconds
  const totalWaves = 3;

  // Wave intensity: sine wave that peaks and drops
  const getWaveIntensity = useCallback((t: number, wave: number): number => {
    const waveDuration = totalDuration / totalWaves;
    const localT = t - wave * waveDuration;
    if (localT < 0 || localT > waveDuration) return 0;
    // Bell curve peak in the middle
    const normalized = localT / waveDuration;
    return Math.sin(normalized * Math.PI) * 100;
  }, []);

  const getCurrentWave = useCallback((t: number): number => {
    const waveDuration = totalDuration / totalWaves;
    return Math.min(Math.floor(t / waveDuration), totalWaves - 1);
  }, []);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const interval = setInterval(() => {
      setTime(prev => {
        const next = prev + 0.1;
        if (next >= totalDuration) {
          setGameState('won');
          return prev;
        }

        const currentWave = getCurrentWave(next);
        const intensity = getWaveIntensity(next, currentWave);
        setWaveProgress(intensity);

        // Check wave transitions
        const prevWave = getCurrentWave(prev);
        if (currentWave > prevWave) {
          setWavesDefeated(currentWave);
        }

        // If not holding during high intensity, lose HP
        if (intensity > 30 && !holding) {
          setHp(h => {
            const newHp = Math.max(0, h - 0.5);
            if (newHp <= 0) {
              setGameState('lost');
            }
            return newHp;
          });
        }
        // Holding regenerates HP slowly
        if (holding && intensity > 0) {
          setHp(h => Math.min(100, h + 0.2));
        }

        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [gameState, holding, getCurrentWave, getWaveIntensity]);

  function startGame() {
    setGameState('playing');
    setTime(0);
    setWaveProgress(0);
    setHolding(false);
    setHp(100);
    setWavesDefeated(0);
  }

  const currentWave = getCurrentWave(time);
  const timeLeft = Math.max(0, Math.ceil(totalDuration - time));
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const getPhaseLabel = () => {
    if (waveProgress < 20) return '😌 Затишье';
    if (waveProgress < 50) return '😐 Тяга нарастает...';
    if (waveProgress < 80) return '😣 Пик приближается!';
    return '🔥 ПИК ТЯГИ!';
  };

  if (gameState === 'idle') {
    return (
      <div className="flex flex-col items-center my-8 gap-4">
        <div className="bg-card pixel-border p-4 sm:p-5 w-full max-w-sm text-center">
          <p className="text-lg mb-2">🌊</p>
          <h3 className="text-xs font-bold mb-3">СИМУЛЯТОР ТЯГИ</h3>
          <p className="text-xs leading-relaxed mb-3">
            Тяга приходит волнами. Каждая волна нарастает, достигает пика и отступает.
            Твоя задача — пережить 3 волны за 3 минуты.
          </p>
          <p className="text-xs leading-relaxed text-muted">
            Удерживай кнопку во время пиков тяги, чтобы не потерять HP.
          </p>
        </div>
        <button
          onClick={startGame}
          className="px-6 py-3 bg-accent pixel-border text-[10px] font-bold hover:bg-accent-dim transition-colors uppercase"
        >
          ▶ НАЧАТЬ ВОЛНУ
        </button>
      </div>
    );
  }

  if (gameState === 'won') {
    return (
      <div className="flex flex-col items-center my-8 gap-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-5xl"
        >
          🏆
        </motion.div>
        <h3 className="text-sm font-bold text-muted">3 ВОЛНЫ ПЕРЕЖИТЫ!</h3>
        <div className="bg-mario-green pixel-border p-4 text-center w-full max-w-sm">
          <p className="text-xs leading-relaxed">
            Ты доказал: тяга — временная. Она всегда отступает.
            Каждый раз, когда ты переживаешь волну без сигареты — ты становишься свободнее.
          </p>
        </div>
        <div className="flex gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className="text-lg">1UP</span>
          ))}
        </div>
        <button
          onClick={startGame}
          className="px-6 py-3 bg-mario-green pixel-border text-[10px] font-bold hover:brightness-110 transition-all uppercase"
        >
          🔄 ЕЩЁ РАЗ
        </button>
      </div>
    );
  }

  if (gameState === 'lost') {
    return (
      <div className="flex flex-col items-center my-8 gap-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-4xl"
        >
          💀
        </motion.div>
        <h3 className="text-sm font-bold">GAME OVER</h3>
        <div className="bg-card pixel-border p-4 text-center w-full max-w-sm">
          <p className="text-xs leading-relaxed">
            Волна {currentWave + 1} оказалась сильнее. Но в реальной жизни
            ты можешь использовать дыхание, движение и другие инструменты.
            Попробуй ещё!
          </p>
        </div>
        <button
          onClick={startGame}
          className="px-6 py-3 bg-accent pixel-border text-[10px] font-bold hover:bg-accent-dim transition-colors uppercase"
        >
          🔄 ПОПРОБОВАТЬ СНОВА
        </button>
      </div>
    );
  }

  // Playing state
  return (
    <div className="flex flex-col items-center my-8 gap-4">
      {/* Header stats */}
      <div className="flex justify-between items-center w-full max-w-sm">
        <div className="flex gap-1">
          {Array.from({ length: totalWaves }).map((_, i) => (
            <span key={i} className="text-sm">
              {i < wavesDefeated ? '⭐' : i === currentWave ? '🌊' : '⬜'}
            </span>
          ))}
        </div>
        <p className="text-[10px] text-muted font-mono">
          {minutes}:{seconds.toString().padStart(2, '0')}
        </p>
      </div>

      {/* HP Bar */}
      <div className="w-full max-w-sm">
        <div className="flex justify-between mb-1">
          <p className="text-[8px] text-muted">HP</p>
          <p className="text-[8px] text-muted">{Math.round(hp)}%</p>
        </div>
        <div className="w-full h-3 bg-card pixel-border overflow-hidden">
          <div
            className={`h-full transition-all duration-200 ${
              hp > 50 ? 'bg-mario-green' : hp > 25 ? 'bg-muted' : 'bg-accent'
            }`}
            style={{ width: `${hp}%` }}
          />
        </div>
      </div>

      {/* Wave visualization */}
      <div className="w-full max-w-sm bg-card pixel-border p-4 relative overflow-hidden">
        <div className="text-center relative z-10">
          <p className="text-[10px] mb-1">ВОЛНА {currentWave + 1}/{totalWaves}</p>
          <p className="text-xs font-bold mb-2">{getPhaseLabel()}</p>
          <div className="flex justify-center items-end h-16 gap-[2px]">
            {Array.from({ length: 20 }).map((_, i) => {
              const barHeight = Math.max(4, (waveProgress / 100) * 64 *
                Math.sin((i / 20) * Math.PI) *
                (0.7 + 0.3 * Math.sin(time * 3 + i)));
              return (
                <div
                  key={i}
                  className={`w-2 rounded-sm transition-all duration-200 ${
                    waveProgress > 70 ? 'bg-accent' : waveProgress > 40 ? 'bg-muted' : 'bg-mario-green'
                  }`}
                  style={{ height: `${barHeight}px` }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Hold button */}
      <motion.button
        onPointerDown={() => setHolding(true)}
        onPointerUp={() => setHolding(false)}
        onPointerLeave={() => setHolding(false)}
        animate={{
          scale: holding ? 0.95 : 1,
          backgroundColor: holding ? '#43b047' : '#e52521',
        }}
        className="w-full max-w-sm py-5 pixel-border text-xs font-bold uppercase select-none touch-none"
      >
        {holding ? '💪 ДЕРЖУ! НЕ ОТПУСКАЙ!' : '👇 УДЕРЖИВАЙ ВО ВРЕМЯ ТЯГИ'}
      </motion.button>

      <p className="text-[8px] text-muted text-center max-w-xs">
        {waveProgress > 50
          ? 'Держи кнопку! Пик скоро пройдёт!'
          : 'Можно отдохнуть — тяга слабая'}
      </p>
    </div>
  );
}
