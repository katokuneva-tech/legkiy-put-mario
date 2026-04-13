'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MuscleGroup {
  name: string;
  emoji: string;
  tensionInstruction: string;
  relaxInstruction: string;
}

const muscleGroups: MuscleGroup[] = [
  {
    name: 'Кисти рук',
    emoji: '✊',
    tensionInstruction: 'Сожмите кулаки максимально крепко',
    relaxInstruction: 'Разожмите и почувствуйте тепло в ладонях',
  },
  {
    name: 'Предплечья',
    emoji: '💪',
    tensionInstruction: 'Согните руки в запястьях к себе, напрягите предплечья',
    relaxInstruction: 'Расслабьте руки, пусть свисают свободно',
  },
  {
    name: 'Плечи',
    emoji: '🏔️',
    tensionInstruction: 'Поднимите плечи к ушам — как можно выше',
    relaxInstruction: 'Резко опустите, почувствуйте тяжесть и расслабление',
  },
  {
    name: 'Лицо',
    emoji: '😤',
    tensionInstruction: 'Зажмурьтесь, нахмурьтесь, сожмите челюсти',
    relaxInstruction: 'Расслабьте лицо полностью, приоткройте рот',
  },
  {
    name: 'Грудь',
    emoji: '🫁',
    tensionInstruction: 'Глубокий вдох — задержите, напрягите грудные мышцы',
    relaxInstruction: 'Медленный выдох — грудь расслабляется',
  },
  {
    name: 'Живот',
    emoji: '🔥',
    tensionInstruction: 'Втяните живот максимально, напрягите пресс',
    relaxInstruction: 'Отпустите, дышите свободно животом',
  },
  {
    name: 'Ноги',
    emoji: '🦵',
    tensionInstruction: 'Вытяните ноги, потяните носки на себя, напрягите',
    relaxInstruction: 'Расслабьте, почувствуйте тепло растекается по ногам',
  },
];

type Phase = 'tension' | 'release' | 'rest';

export default function PMR() {
  const [state, setState] = useState<'idle' | 'running' | 'done'>('idle');
  const [groupIndex, setGroupIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('tension');
  const [countdown, setCountdown] = useState(0);

  const phaseDurations: Record<Phase, number> = {
    tension: 5,
    release: 3,
    rest: 3,
  };

  const start = useCallback(() => {
    setState('running');
    setGroupIndex(0);
    setPhase('tension');
    setCountdown(5);
  }, []);

  useEffect(() => {
    if (state !== 'running') return;
    if (countdown <= 0) {
      // Advance phase
      if (phase === 'tension') {
        setPhase('release');
        setCountdown(phaseDurations.release);
      } else if (phase === 'release') {
        setPhase('rest');
        setCountdown(phaseDurations.rest);
      } else {
        // Move to next group
        const next = groupIndex + 1;
        if (next >= muscleGroups.length) {
          setState('done');
        } else {
          setGroupIndex(next);
          setPhase('tension');
          setCountdown(phaseDurations.tension);
        }
      }
      return;
    }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [state, countdown, phase, groupIndex]);

  const group = muscleGroups[groupIndex];

  const phaseColors: Record<Phase, string> = {
    tension: 'bg-accent',
    release: 'bg-mario-green',
    rest: 'bg-card',
  };

  const phaseLabels: Record<Phase, string> = {
    tension: '🔴 НАПРЯГИТЕ',
    release: '🟢 РАССЛАБЬТЕ',
    rest: '😌 Отдых',
  };

  if (state === 'idle') {
    return (
      <div className="flex flex-col items-center my-6 gap-4">
        <div className="bg-card pixel-border p-4 w-full text-center">
          <p className="text-xs font-bold mb-2">МЫШЕЧНАЯ РЕЛАКСАЦИЯ</p>
          <p className="text-xs leading-relaxed">
            Прогрессивная мышечная релаксация Джекобсона: напрягаем → резко расслабляем
            каждую группу мышц. 7 зон за 2 минуты.
          </p>
        </div>
        {/* Preview zones */}
        <div className="flex flex-wrap gap-2 justify-center">
          {muscleGroups.map((g, i) => (
            <div key={i} className="w-10 h-10 bg-card pixel-border flex items-center justify-center text-sm">
              {g.emoji}
            </div>
          ))}
        </div>
        <button
          onClick={start}
          className="px-6 py-3 bg-accent pixel-border text-[10px] font-bold hover:bg-accent-dim transition-colors uppercase"
        >
          ▶ НАЧАТЬ
        </button>
      </div>
    );
  }

  if (state === 'done') {
    return (
      <div className="flex flex-col items-center my-6 gap-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-4xl"
        >
          ⭐
        </motion.div>
        <h3 className="text-xs font-bold">ПОЛНОЕ РАССЛАБЛЕНИЕ!</h3>
        <div className="bg-mario-green pixel-border p-4 text-center w-full">
          <p className="text-xs leading-relaxed">
            Все 7 зон проработаны. Тело расслаблено по-настоящему —
            без никотина, без обмана. Запомните это ощущение.
          </p>
        </div>
        <div className="flex gap-1">
          {muscleGroups.map((g, i) => (
            <span key={i} className="text-sm">⭐</span>
          ))}
        </div>
        <button
          onClick={start}
          className="px-4 py-2 bg-card pixel-border text-[10px] font-bold hover:brightness-110 transition-all"
        >
          🔄 ПОВТОРИТЬ
        </button>
      </div>
    );
  }

  // Running
  return (
    <div className="flex flex-col items-center my-6 gap-4">
      {/* Progress dots */}
      <div className="flex gap-1">
        {muscleGroups.map((g, i) => (
          <div
            key={i}
            className={`w-8 h-8 pixel-border flex items-center justify-center text-xs transition-all ${
              i < groupIndex
                ? 'bg-mario-green'
                : i === groupIndex
                ? 'bg-muted'
                : 'bg-card'
            }`}
          >
            {i < groupIndex ? '⭐' : g.emoji}
          </div>
        ))}
      </div>

      <p className="text-[10px] text-muted">
        Зона {groupIndex + 1}/{muscleGroups.length}: {group.name}
      </p>

      {/* Main exercise block */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${groupIndex}-${phase}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className={`w-full pixel-border p-5 text-center transition-colors ${phaseColors[phase]}`}
        >
          <div className="text-3xl mb-2">{group.emoji}</div>
          <p className="text-xs font-bold mb-3">{phaseLabels[phase]}</p>

          {/* Countdown */}
          <motion.div
            className="w-16 h-16 bg-background/20 pixel-border flex items-center justify-center mx-auto mb-3"
            animate={phase === 'tension' ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <span className="text-2xl font-bold">{countdown}</span>
          </motion.div>

          <p className="text-xs leading-relaxed">
            {phase === 'tension' ? group.tensionInstruction :
             phase === 'release' ? group.relaxInstruction :
             'Почувствуйте разницу между напряжением и расслаблением'}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
