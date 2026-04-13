'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import BreathingExercise from './BreathingExercise';
import PMR from './PMR';
import BodyScan from './BodyScan';

const stressTools = [
  {
    id: 'breathing',
    icon: '🍄',
    title: 'Дыхание 4-7-8',
    description: 'Три цикла дыхания, которые реально снижают кортизол',
  },
  {
    id: 'pmr',
    icon: '⭐',
    title: 'Мышечная релаксация',
    description: '7 зон тела: напрягаем → расслабляем. Полное расслабление за 2 минуты.',
  },
  {
    id: 'bodyscan',
    icon: '🧘',
    title: 'Сканирование тела',
    description: 'Тапни зону напряжения — получи упражнение для расслабления.',
  },
  {
    id: 'cold',
    icon: '❄️',
    title: 'Холодовой шок',
    description: 'Приложите лёд к запястьям или умойтесь ледяной водой. Это активирует «нырятельный рефлекс» — пульс замедляется, тревога отступает за 30 секунд. Мощнее любой сигареты.',
  },
  {
    id: 'reframe',
    icon: '🔥',
    title: 'Рефрейминг',
    description: 'Скажите вслух: «Это не стресс хочет сигарету. Это никотиновый голод маскируется под стресс. Через 3 минуты он пройдёт.» — Проговаривание вслух переключает мозг из автопилота в осознанный режим.',
  },
  {
    id: 'walk',
    icon: '1UP',
    title: 'Прогулка 2 минуты',
    description: 'Встаньте и пройдите 100 шагов. Не быстро, не медленно — в своём темпе. Движение перенаправляет кровь от зоны стресса в мозге к мышцам. Тяга отступает к 60-му шагу.',
  },
];

export default function StressToolkit() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="my-8 space-y-4">
      <p className="text-[10px] text-muted mb-2">POWER-UPS: АНТИСТРЕСС</p>

      {stressTools.map((tool) => (
        <motion.div key={tool.id} layout>
          <button
            onClick={() => setActive(active === tool.id ? null : tool.id)}
            className={`w-full text-left px-3 sm:px-5 py-3 sm:py-4 pixel-border transition-all ${
              active === tool.id ? 'bg-mario-green' : 'bg-card active:brightness-110'
            }`}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="w-7 h-7 sm:w-8 sm:h-8 bg-muted pixel-border flex items-center justify-center text-[10px] sm:text-xs text-mario-brown font-bold shrink-0">{tool.icon}</span>
              <div>
                <span className="font-bold text-xs sm:text-sm">{tool.title}</span>
                {active !== tool.id && (
                  <span className="text-muted text-[10px] ml-1 sm:ml-2">▼</span>
                )}
              </div>
            </div>
          </button>

          {active === tool.id && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-card/50 pixel-border border-t-0 px-3 sm:px-5 py-3 sm:py-4"
            >
              {tool.id === 'breathing' ? (
                <BreathingExercise />
              ) : tool.id === 'pmr' ? (
                <PMR />
              ) : tool.id === 'bodyscan' ? (
                <BodyScan />
              ) : (
                <p className="text-xs sm:text-sm leading-relaxed">{tool.description}</p>
              )}
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
