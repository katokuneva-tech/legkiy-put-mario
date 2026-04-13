'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { setState } from '@/lib/store';
import { Trigger } from '@/lib/types';

const questions = [
  {
    question: 'Когда вы чаще всего тянетесь к сигарете?',
    options: [
      { label: 'Когда нервничаю или переживаю', icon: '😰', trigger: 'stress' as const },
      { label: 'Когда нечем заняться', icon: '😴', trigger: 'boredom' as const },
      { label: 'В обоих случаях', icon: '🤷', trigger: 'both' as const },
    ],
  },
  {
    question: 'Что описывает вашу привычку?',
    options: [
      { label: 'Способ «выдохнуть» после стресса', icon: '💨', trigger: 'stress' as const },
      { label: 'Курю на автомате, занять время', icon: '⏰', trigger: 'boredom' as const },
      { label: 'И то, и другое', icon: '🔄', trigger: 'both' as const },
    ],
  },
  {
    question: 'Без сигареты вы чувствуете:',
    options: [
      { label: 'Тревогу и напряжение', icon: '😬', trigger: 'stress' as const },
      { label: 'Пустоту и беспокойство', icon: '😶', trigger: 'boredom' as const },
      { label: 'Всё вместе', icon: '😵', trigger: 'both' as const },
    ],
  },
];

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ stress: 0, boredom: 0, both: 0 });

  function handleSelect(trigger: Trigger) {
    const newScores = { ...scores, [trigger]: scores[trigger] + 1 };
    setScores(newScores);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      let result: Trigger;
      if (newScores.both >= 2) result = 'both';
      else if (newScores.stress > newScores.boredom) result = 'stress';
      else if (newScores.boredom > newScores.stress) result = 'boredom';
      else result = 'both';
      setState({ trigger: result, currentChapter: 1 });
      router.push('/chapters/1');
    }
  }

  const q = questions[step];

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 min-h-[100dvh] relative">
      <div className="absolute top-6 left-6 text-2xl sm:text-4xl select-none">☁️</div>
      <div className="absolute top-10 right-8 text-xl sm:text-3xl select-none">☁️</div>

      <div className="w-full max-w-md">
        <div className="text-center mb-3">
          <span className="text-muted text-[8px] sm:text-[10px]">WORLD 1-{step + 1}</span>
        </div>

        {/* Progress coins */}
        <div className="flex gap-2 mb-6 sm:mb-8 justify-center">
          {questions.map((_, i) => (
            <motion.div
              key={i}
              className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-base sm:text-lg pixel-border ${
                i <= step ? 'bg-muted' : 'bg-card'
              }`}
              animate={i === step ? { scaleX: [1, 0.2, 1] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            >
              {i <= step ? '🪙' : '·'}
            </motion.div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-card pixel-border p-4 sm:p-6 mb-4 sm:mb-6">
              <h2 className="text-xs sm:text-sm font-bold leading-relaxed text-center">
                {q.question}
              </h2>
            </div>

            <div className="flex flex-col gap-2 sm:gap-3">
              {q.options.map((opt) => (
                <motion.button
                  key={opt.label}
                  onClick={() => handleSelect(opt.trigger)}
                  whileTap={{ scale: 0.97 }}
                  className="w-full text-left px-4 sm:px-5 py-3 sm:py-4 bg-mario-green pixel-border text-xs sm:text-sm active:brightness-110 transition-all flex items-center gap-2 sm:gap-3"
                >
                  <span className="text-lg sm:text-xl shrink-0">{opt.icon}</span>
                  <span>{opt.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-12 ground-blocks border-t-4 border-black" />
    </main>
  );
}
