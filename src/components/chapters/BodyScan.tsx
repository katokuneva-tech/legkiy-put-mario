'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BodyZone {
  id: string;
  name: string;
  emoji: string;
  exercise: string;
  duration: number;
  instructions: string[];
}

const bodyZones: BodyZone[] = [
  {
    id: 'head',
    name: 'Голова',
    emoji: '🧠',
    exercise: 'Массаж висков',
    duration: 15,
    instructions: [
      'Поставьте пальцы на виски',
      'Круговые движения 5 секунд вправо',
      'Круговые движения 5 секунд влево',
      'Лёгкое давление и отпускание',
    ],
  },
  {
    id: 'neck',
    name: 'Шея',
    emoji: '🦒',
    exercise: 'Повороты шеи',
    duration: 20,
    instructions: [
      'Медленно поверните голову вправо — задержите 3 сек',
      'Медленно поверните голову влево — задержите 3 сек',
      'Наклон к правому плечу — задержите 3 сек',
      'Наклон к левому плечу — задержите 3 сек',
      'Опустите подбородок к груди — задержите 5 сек',
    ],
  },
  {
    id: 'shoulders',
    name: 'Плечи',
    emoji: '💪',
    exercise: 'Подъём-сброс',
    duration: 15,
    instructions: [
      'Поднимите плечи к ушам — максимально высоко',
      'Напрягите — задержите 5 секунд',
      'Резко сбросьте вниз — расслабьте полностью',
      'Повторите ещё 2 раза',
    ],
  },
  {
    id: 'hands',
    name: 'Руки',
    emoji: '🤲',
    exercise: 'Сжатие-разжатие',
    duration: 15,
    instructions: [
      'Сожмите кулаки максимально крепко',
      'Задержите 5 секунд',
      'Резко разожмите — растопырьте пальцы',
      'Потрясите кистями 5 секунд',
    ],
  },
  {
    id: 'chest',
    name: 'Грудь',
    emoji: '🫁',
    exercise: 'Раскрытие грудной клетки',
    duration: 15,
    instructions: [
      'Сведите лопатки назад',
      'Раскройте грудную клетку — вдох',
      'Задержите 5 секунд',
      'Расслабьте — выдох',
      'Повторите 3 раза',
    ],
  },
  {
    id: 'core',
    name: 'Живот',
    emoji: '🔥',
    exercise: 'Дыхание животом',
    duration: 20,
    instructions: [
      'Положите руку на живот',
      'Вдохните носом — живот надувается (4 сек)',
      'Задержите дыхание (2 сек)',
      'Выдохните ртом — живот втягивается (6 сек)',
      'Повторите 3 раза',
    ],
  },
  {
    id: 'legs',
    name: 'Ноги',
    emoji: '🦵',
    exercise: 'Напряжение-расслабление',
    duration: 15,
    instructions: [
      'Сидя: напрягите мышцы ног — все сразу',
      'Поднимите ноги над полом на 5 см',
      'Задержите 5 секунд',
      'Резко расслабьте, уроните ноги',
      'Потрясите стопами',
    ],
  },
];

export default function BodyScan() {
  const [selectedZone, setSelectedZone] = useState<BodyZone | null>(null);
  const [exerciseActive, setExerciseActive] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [countdown, setCountdown] = useState(0);
  const [completedZones, setCompletedZones] = useState<Set<string>>(new Set());

  const startExercise = useCallback(() => {
    if (!selectedZone) return;
    setExerciseActive(true);
    setStepIndex(0);
    setCountdown(selectedZone.duration);
  }, [selectedZone]);

  useEffect(() => {
    if (!exerciseActive || !selectedZone) return;
    if (countdown <= 0) {
      setExerciseActive(false);
      setCompletedZones(prev => new Set(prev).add(selectedZone.id));
      return;
    }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [exerciseActive, countdown, selectedZone]);

  // Advance step display based on time elapsed
  useEffect(() => {
    if (!exerciseActive || !selectedZone) return;
    const elapsed = selectedZone.duration - countdown;
    const stepDuration = selectedZone.duration / selectedZone.instructions.length;
    const newStep = Math.min(
      Math.floor(elapsed / stepDuration),
      selectedZone.instructions.length - 1
    );
    setStepIndex(newStep);
  }, [countdown, exerciseActive, selectedZone]);

  const allDone = completedZones.size === bodyZones.length;

  return (
    <div className="my-8">
      <div className="flex justify-between items-center mb-4">
        <p className="text-[10px] text-muted">BODY SCAN: тапни зону напряжения</p>
        <p className="text-[10px] text-muted">{completedZones.size}/{bodyZones.length}</p>
      </div>

      {/* Body map */}
      <div className="flex flex-col items-center gap-2 mb-6">
        {/* Head */}
        <div className="flex justify-center">
          <ZoneButton zone={bodyZones[0]} completed={completedZones.has('head')} selected={selectedZone?.id === 'head'} onClick={() => setSelectedZone(bodyZones[0])} />
        </div>
        {/* Neck */}
        <div className="flex justify-center">
          <ZoneButton zone={bodyZones[1]} completed={completedZones.has('neck')} selected={selectedZone?.id === 'neck'} onClick={() => setSelectedZone(bodyZones[1])} />
        </div>
        {/* Shoulders + Hands row */}
        <div className="flex gap-4 items-center">
          <ZoneButton zone={bodyZones[3]} completed={completedZones.has('hands')} selected={selectedZone?.id === 'hands'} onClick={() => setSelectedZone(bodyZones[3])} />
          <ZoneButton zone={bodyZones[2]} completed={completedZones.has('shoulders')} selected={selectedZone?.id === 'shoulders'} onClick={() => setSelectedZone(bodyZones[2])} />
          <ZoneButton zone={bodyZones[3]} completed={completedZones.has('hands')} selected={selectedZone?.id === 'hands'} onClick={() => setSelectedZone(bodyZones[3])} />
        </div>
        {/* Chest */}
        <div className="flex justify-center">
          <ZoneButton zone={bodyZones[4]} completed={completedZones.has('chest')} selected={selectedZone?.id === 'chest'} onClick={() => setSelectedZone(bodyZones[4])} />
        </div>
        {/* Core */}
        <div className="flex justify-center">
          <ZoneButton zone={bodyZones[5]} completed={completedZones.has('core')} selected={selectedZone?.id === 'core'} onClick={() => setSelectedZone(bodyZones[5])} />
        </div>
        {/* Legs */}
        <div className="flex justify-center">
          <ZoneButton zone={bodyZones[6]} completed={completedZones.has('legs')} selected={selectedZone?.id === 'legs'} onClick={() => setSelectedZone(bodyZones[6])} />
        </div>
      </div>

      {/* Exercise panel */}
      <AnimatePresence mode="wait">
        {selectedZone && (
          <motion.div
            key={selectedZone.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`pixel-border p-4 sm:p-5 ${
              completedZones.has(selectedZone.id) ? 'bg-mario-green' : 'bg-card'
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{selectedZone.emoji}</span>
              <h3 className="text-xs font-bold">{selectedZone.name}: {selectedZone.exercise}</h3>
            </div>

            {exerciseActive ? (
              <div className="space-y-3">
                {/* Timer */}
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-muted pixel-border flex items-center justify-center">
                    <span className="text-xl font-bold text-mario-brown">{countdown}</span>
                  </div>
                </div>
                {/* Current instruction */}
                <motion.div
                  key={stepIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-background/20 pixel-border p-3 text-center"
                >
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {selectedZone.instructions[stepIndex]}
                  </p>
                  <p className="text-[8px] text-muted mt-2">
                    Шаг {stepIndex + 1}/{selectedZone.instructions.length}
                  </p>
                </motion.div>
              </div>
            ) : completedZones.has(selectedZone.id) ? (
              <div className="text-center">
                <p className="text-xs mb-2">⭐ Зона проработана!</p>
                <button
                  onClick={startExercise}
                  className="px-4 py-2 bg-card pixel-border text-[10px] font-bold hover:brightness-110 transition-all"
                >
                  🔄 ПОВТОРИТЬ
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <ul className="space-y-1">
                  {selectedZone.instructions.map((inst, i) => (
                    <li key={i} className="text-xs leading-relaxed flex gap-2">
                      <span className="text-muted shrink-0">▸</span>
                      {inst}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={startExercise}
                  className="w-full mt-3 px-4 py-3 bg-accent pixel-border text-[10px] font-bold hover:bg-accent-dim transition-colors uppercase"
                >
                  ▶ НАЧАТЬ ({selectedZone.duration} сек)
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {allDone && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 bg-muted pixel-border p-4 text-center text-mario-brown"
        >
          <p className="text-lg mb-1">🏆</p>
          <p className="text-xs font-bold">FULL BODY CLEAR!</p>
          <p className="text-[10px] mt-1">Всё тело просканировано и проработано</p>
        </motion.div>
      )}
    </div>
  );
}

function ZoneButton({
  zone,
  completed,
  selected,
  onClick,
}: {
  zone: BodyZone;
  completed: boolean;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      className={`w-12 h-12 sm:w-14 sm:h-14 pixel-border flex items-center justify-center text-base transition-all ${
        completed
          ? 'bg-mario-green'
          : selected
          ? 'bg-muted'
          : 'bg-card hover:bg-card-hover'
      }`}
    >
      {completed ? '⭐' : zone.emoji}
    </motion.button>
  );
}
