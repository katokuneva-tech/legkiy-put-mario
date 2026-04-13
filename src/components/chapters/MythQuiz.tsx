'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { myths } from '@/content/chapters';

interface QuizItem {
  statement: string;
  isMyth: boolean;
  explanation: string;
}

const quizItems: QuizItem[] = [
  ...myths.map(m => ({
    statement: m.myth,
    isMyth: true,
    explanation: m.truth,
  })),
  {
    statement: 'Никотин вызывает зависимость быстрее героина',
    isMyth: false,
    explanation: 'Правда! По скорости формирования зависимости никотин опережает большинство наркотиков. Достаточно нескольких сигарет.',
  },
  {
    statement: 'Через 20 минут после последней сигареты пульс приходит в норму',
    isMyth: false,
    explanation: 'Правда! Тело начинает восстанавливаться почти мгновенно. Это показывает, как сильно курение давит на организм.',
  },
  {
    statement: 'Лёгкие сигареты менее вредны',
    isMyth: true,
    explanation: 'Миф! Курильщики лёгких сигарет затягиваются глубже и чаще, получая ту же дозу токсинов. Маркетинговая уловка.',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MythQuiz() {
  const [items, setItems] = useState<QuizItem[]>([]);
  const [current, setCurrent] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<'correct' | 'wrong' | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [timer, setTimer] = useState(10);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    setItems(shuffle(quizItems));
    setTimerActive(true);
  }, []);

  useEffect(() => {
    if (!timerActive || answered || gameOver || items.length === 0) return;
    if (timer <= 0) {
      handleAnswer(null);
      return;
    }
    const t = setTimeout(() => setTimer(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, timerActive, answered, gameOver, items.length]);

  const handleAnswer = useCallback((userSaysMyth: boolean | null) => {
    if (answered || gameOver || items.length === 0) return;
    const item = items[current];
    const correct = userSaysMyth === item.isMyth;

    if (correct) {
      setScore(s => s + 100 + timer * 10);
      setAnswered('correct');
    } else {
      setLives(l => l - 1);
      setAnswered('wrong');
      if (lives <= 1) {
        setGameOver(true);
      }
    }
    setTimerActive(false);
  }, [answered, gameOver, items, current, timer, lives]);

  function nextQuestion() {
    if (current + 1 >= items.length) {
      setGameOver(true);
      return;
    }
    setCurrent(c => c + 1);
    setAnswered(null);
    setTimer(10);
    setTimerActive(true);
  }

  function restart() {
    setItems(shuffle(quizItems));
    setCurrent(0);
    setLives(3);
    setScore(0);
    setAnswered(null);
    setGameOver(false);
    setTimer(10);
    setTimerActive(true);
  }

  if (items.length === 0) return null;

  if (gameOver) {
    const won = lives > 0;
    return (
      <div className="flex flex-col items-center my-8 gap-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-4xl"
        >
          {won ? '🏆' : '💀'}
        </motion.div>
        <h3 className="text-sm font-bold">
          {won ? 'GAME CLEAR!' : 'GAME OVER'}
        </h3>
        <div className="bg-card pixel-border p-4 text-center">
          <p className="text-xs mb-2">SCORE: {score}</p>
          <p className="text-xs">
            {won
              ? `Ты разоблачил все мифы! ${current + 1}/${items.length} вопросов`
              : 'Мифы оказались хитрее. Попробуй ещё раз!'}
          </p>
        </div>
        <button
          onClick={restart}
          className="px-6 py-3 bg-mario-green pixel-border text-[10px] font-bold hover:brightness-110 transition-all uppercase"
        >
          🔄 ЕЩЁ РАЗ
        </button>
      </div>
    );
  }

  const item = items[current];

  return (
    <div className="flex flex-col gap-4 my-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex gap-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className="text-sm">
              {i < lives ? '🍄' : '💀'}
            </span>
          ))}
        </div>
        <p className="text-[10px] text-muted">
          {current + 1}/{items.length}
        </p>
        <p className="text-[10px] text-muted">SCORE: {score}</p>
      </div>

      {/* Timer bar */}
      <div className="w-full h-2 bg-card pixel-border overflow-hidden">
        <motion.div
          className={`h-full ${timer <= 3 ? 'bg-accent' : 'bg-mario-green'}`}
          initial={{ width: '100%' }}
          animate={{ width: `${(timer / 10) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="bg-muted pixel-border p-4 sm:p-5 text-mario-brown text-center"
        >
          <p className="text-[8px] text-mario-brown/60 mb-2">ПРАВДА ИЛИ МИФ?</p>
          <p className="text-xs sm:text-sm font-bold leading-relaxed">
            &laquo;{item.statement}&raquo;
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Answer buttons or result */}
      {!answered ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleAnswer(false)}
            className="bg-mario-green pixel-border px-4 py-3 text-[10px] sm:text-xs font-bold hover:brightness-110 transition-all uppercase"
          >
            ✓ ПРАВДА
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="bg-accent pixel-border px-4 py-3 text-[10px] sm:text-xs font-bold hover:bg-accent-dim transition-colors uppercase"
          >
            ✗ МИФ
          </button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`pixel-border p-4 ${
            answered === 'correct' ? 'bg-mario-green' : 'bg-accent'
          }`}
        >
          <div className="flex items-start gap-2">
            <span className="text-lg">{answered === 'correct' ? '⭐' : '❌'}</span>
            <div>
              <p className="text-xs font-bold mb-1">
                {answered === 'correct' ? 'ВЕРНО!' : 'НЕВЕРНО!'}
                {answered === 'correct' && (
                  <span className="ml-2 text-muted">+{100 + timer * 10}</span>
                )}
              </p>
              <p className="text-xs leading-relaxed">{item.explanation}</p>
            </div>
          </div>
          <button
            onClick={nextQuestion}
            className="mt-3 w-full bg-card pixel-border px-4 py-2 text-[10px] font-bold hover:brightness-110 transition-all uppercase"
          >
            ДАЛЬШЕ ▶
          </button>
        </motion.div>
      )}
    </div>
  );
}
