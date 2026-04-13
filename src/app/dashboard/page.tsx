'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { getState, addCheckin } from '@/lib/store';
import { UserState, DailyCheckin } from '@/lib/types';
import { healingTimeline } from '@/content/chapters';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const [state, setLocalState] = useState<UserState | null>(null);
  const [mood, setMood] = useState(3);
  const [cravingLevel, setCravingLevel] = useState(3);
  const [checkedIn, setCheckedIn] = useState(false);

  useEffect(() => {
    const s = getState();
    if (!s.quitDate) {
      router.push('/');
      return;
    }
    setLocalState(s);

    // Check if already checked in today
    const today = new Date().toISOString().split('T')[0];
    const todayCheckin = s.dailyCheckins.find(c => c.date === today);
    if (todayCheckin) {
      setMood(todayCheckin.mood);
      setCravingLevel(todayCheckin.cravingLevel);
      setCheckedIn(true);
    }
  }, [router]);

  if (!state || !state.quitDate) return null;

  const quitDate = new Date(state.quitDate);
  const now = new Date();
  const diffMs = now.getTime() - quitDate.getTime();
  const isQuitStarted = diffMs >= 0;

  // Stats
  const diffDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const diffHours = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60)));
  const diffMinutes = Math.max(0, Math.floor(diffMs / (1000 * 60)));
  const cigarettesNotSmoked = diffDays * state.cigarettesPerDay;
  const moneySaved = Math.round((cigarettesNotSmoked / 20) * state.pricePerPack);

  // Healing progress
  const healingMilestones = [
    { minutes: 20, ...healingTimeline[0] },
    { minutes: 480, ...healingTimeline[1] },
    { minutes: 1440, ...healingTimeline[2] },
    { minutes: 2880, ...healingTimeline[3] },
    { minutes: 4320, ...healingTimeline[4] },
    { minutes: 20160, ...healingTimeline[5] },
    { minutes: 43200, ...healingTimeline[6] },
    { minutes: 525600, ...healingTimeline[7] },
  ];

  const nextMilestone = healingMilestones.find(m => m.minutes > diffMinutes);
  const completedMilestones = healingMilestones.filter(m => m.minutes <= diffMinutes);

  // Craving stats
  const totalCravings = state.cravingLogs.length;
  const survivedCravings = state.cravingLogs.filter(l => l.survived).length;

  // Recent checkins for chart (last 7 days)
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });

  const chartData = last7Days.map(date => {
    const checkin = state.dailyCheckins.find(c => c.date === date);
    return {
      date,
      day: new Date(date).toLocaleDateString('ru-RU', { weekday: 'short' }),
      mood: checkin?.mood ?? 0,
      craving: checkin?.cravingLevel ?? 0,
    };
  });

  function handleCheckin() {
    const today = new Date().toISOString().split('T')[0];
    addCheckin({ date: today, mood, cravingLevel });
    setCheckedIn(true);
    setLocalState(getState());
  }

  const levelIcons = ['🍄', '⭐', '🔥', '❄️', '🏁', '1UP', '🏆', '👑'];

  return (
    <main className="flex-1 flex flex-col items-center px-4 sm:px-6 pt-6 sm:pt-8 pb-20 sm:pb-24 min-h-[100dvh] relative">
      <div className="w-full max-w-md space-y-4">
        {/* Header */}
        <div className="text-center mb-2">
          <p className="text-[8px] text-muted tracking-[0.2em] mb-1">DASHBOARD</p>
          <h1 className="text-sm sm:text-base font-bold">
            {isQuitStarted ? '🏆 СВОБОДА' : '⏳ ДО СТАРТА'}
          </h1>
        </div>

        {!isQuitStarted ? (
          <div className="bg-card pixel-border p-4 text-center">
            <p className="text-xs mb-2">Дата свободы:</p>
            <p className="text-sm font-bold text-muted">
              {quitDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
            <p className="text-xs mt-2">
              Осталось {Math.ceil(Math.abs(diffMs) / (1000 * 60 * 60 * 24))} дней
            </p>
          </div>
        ) : (
          <>
            {/* Main stats */}
            <div className="grid grid-cols-2 gap-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-mario-green pixel-border p-3 text-center"
              >
                <p className="text-lg sm:text-xl font-bold">{diffDays}</p>
                <p className="text-[7px] text-foreground/80">ДНЕЙ БЕЗ</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-muted pixel-border p-3 text-center text-mario-brown"
              >
                <p className="text-lg sm:text-xl font-bold">{moneySaved}₽</p>
                <p className="text-[7px]">СЭКОНОМЛЕНО</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card pixel-border p-3 text-center"
              >
                <p className="text-lg sm:text-xl font-bold">{cigarettesNotSmoked}</p>
                <p className="text-[7px] text-foreground/80">НЕ ВЫКУРЕНО</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card pixel-border p-3 text-center"
              >
                <p className="text-lg sm:text-xl font-bold">
                  {totalCravings > 0 ? Math.round((survivedCravings / totalCravings) * 100) : 100}%
                </p>
                <p className="text-[7px] text-foreground/80">WIN RATE</p>
              </motion.div>
            </div>

            {/* Next healing milestone */}
            {nextMilestone && (
              <div className="bg-card pixel-border p-3">
                <p className="text-[8px] text-muted mb-2">СЛЕДУЮЩИЙ LEVEL UP</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted pixel-border flex items-center justify-center text-sm text-mario-brown font-bold shrink-0">
                    {levelIcons[completedMilestones.length] || '⭐'}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted">{nextMilestone.time}</p>
                    <p className="text-[10px] leading-relaxed">{nextMilestone.text}</p>
                    <p className="text-[8px] text-muted mt-1">
                      {nextMilestone.minutes - diffMinutes > 60
                        ? `Через ${Math.ceil((nextMilestone.minutes - diffMinutes) / 60)} ч`
                        : `Через ${nextMilestone.minutes - diffMinutes} мин`}
                    </p>
                  </div>
                </div>
                {/* Progress bar to next milestone */}
                <div className="w-full h-2 bg-background/30 pixel-border overflow-hidden mt-2">
                  {(() => {
                    const prevMilestone = completedMilestones[completedMilestones.length - 1];
                    const from = prevMilestone ? prevMilestone.minutes : 0;
                    const to = nextMilestone.minutes;
                    const progress = Math.min(100, ((diffMinutes - from) / (to - from)) * 100);
                    return (
                      <div
                        className="h-full bg-mario-green"
                        style={{ width: `${progress}%` }}
                      />
                    );
                  })()}
                </div>
              </div>
            )}

            {/* Completed milestones */}
            {completedMilestones.length > 0 && (
              <div className="bg-card pixel-border p-3">
                <p className="text-[8px] text-muted mb-2">ПРОЙДЕННЫЕ УРОВНИ ({completedMilestones.length}/{healingMilestones.length})</p>
                <div className="flex flex-wrap gap-1">
                  {completedMilestones.map((m, i) => (
                    <div
                      key={i}
                      className="bg-mario-green pixel-border px-2 py-1 text-[7px] font-bold"
                      title={m.text}
                    >
                      {levelIcons[i]} {m.time}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Daily check-in */}
            <div className="bg-card pixel-border p-4">
              <p className="text-[8px] text-muted mb-3">
                {checkedIn ? '✅ ЕЖЕДНЕВНЫЙ ЧЕКИН' : 'ЕЖЕДНЕВНЫЙ ЧЕКИН'}
              </p>

              <div className="space-y-3">
                <div>
                  <p className="text-[10px] mb-1">Настроение</p>
                  <div className="flex gap-1">
                    {['😞', '😐', '🙂', '😊', '🤩'].map((emoji, i) => (
                      <button
                        key={i}
                        onClick={() => { setMood(i + 1); setCheckedIn(false); }}
                        className={`flex-1 py-2 pixel-border text-center text-sm transition-all ${
                          mood === i + 1 ? 'bg-muted' : 'bg-background/20'
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] mb-1">Уровень тяги</p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(level => (
                      <button
                        key={level}
                        onClick={() => { setCravingLevel(level); setCheckedIn(false); }}
                        className={`flex-1 py-2 pixel-border text-center text-[10px] font-bold transition-all ${
                          cravingLevel === level
                            ? level <= 2 ? 'bg-mario-green' : level <= 3 ? 'bg-muted text-mario-brown' : 'bg-accent'
                            : 'bg-background/20'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between text-[7px] text-muted mt-1">
                    <span>нет тяги</span>
                    <span>максимум</span>
                  </div>
                </div>

                {!checkedIn && (
                  <button
                    onClick={handleCheckin}
                    className="w-full bg-mario-green pixel-border px-4 py-2 text-[10px] font-bold hover:brightness-110 transition-all uppercase"
                  >
                    ⭐ СОХРАНИТЬ
                  </button>
                )}
              </div>
            </div>

            {/* Weekly chart */}
            {state.dailyCheckins.length > 0 && (
              <div className="bg-card pixel-border p-3">
                <p className="text-[8px] text-muted mb-2">НЕДЕЛЯ</p>
                <div className="flex items-end gap-1 h-20">
                  {chartData.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      {/* Mood bar */}
                      <div className="w-full flex flex-col items-center">
                        <div
                          className={`w-full rounded-sm ${d.mood > 0 ? 'bg-mario-green' : 'bg-background/20'}`}
                          style={{ height: `${d.mood ? d.mood * 12 : 4}px` }}
                        />
                      </div>
                      {/* Craving bar */}
                      <div className="w-full flex flex-col items-center">
                        <div
                          className={`w-full rounded-sm ${d.craving > 0 ? 'bg-accent' : 'bg-background/20'}`}
                          style={{ height: `${d.craving ? d.craving * 6 : 2}px` }}
                        />
                      </div>
                      <p className="text-[6px] text-muted">{d.day}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 justify-center mt-2">
                  <span className="text-[7px] text-muted">🟢 настроение</span>
                  <span className="text-[7px] text-muted">🔴 тяга</span>
                </div>
              </div>
            )}

            {/* Craving battle stats */}
            {totalCravings > 0 && (
              <div className="bg-card pixel-border p-3">
                <p className="text-[8px] text-muted mb-2">БИТВЫ С ТЯГОЙ</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-sm font-bold text-mario-green">{survivedCravings}</p>
                    <p className="text-[7px] text-muted">ПОБЕД</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold">{totalCravings}</p>
                    <p className="text-[7px] text-muted">БИТВ</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-accent">{totalCravings - survivedCravings}</p>
                    <p className="text-[7px] text-muted">ПОРАЖЕНИЙ</p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center pt-4 border-t-4 border-mario-green gap-2">
          <Link
            href="/chapters/1"
            className="text-[10px] text-muted hover:text-foreground transition-colors"
          >
            ◀ ГЛАВЫ
          </Link>
          <Link
            href="/finale"
            className="text-[10px] text-muted hover:text-foreground transition-colors"
          >
            ФИНАЛ ▶
          </Link>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-12 ground-blocks border-t-4 border-black" />
    </main>
  );
}
