'use client';

import { UserState, CravingLog, DailyCheckin } from './types';

const STORAGE_KEY = 'legkiy-put-state';

const defaultState: UserState = {
  trigger: null,
  currentChapter: 0,
  completedChapters: [],
  quitDate: null,
  completedAt: null,
  cravingLogs: [],
  dailyCheckins: [],
  cigarettesPerDay: 20,
  pricePerPack: 250,
};

export function getState(): UserState {
  if (typeof window === 'undefined') return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
  } catch {
    return defaultState;
  }
}

export function setState(partial: Partial<UserState>) {
  const current = getState();
  const next = { ...current, ...partial };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  return defaultState;
}

export function logCraving(log: CravingLog) {
  const state = getState();
  const logs = [...state.cravingLogs, log];
  setState({ cravingLogs: logs });
  return logs;
}

export function addCheckin(checkin: DailyCheckin) {
  const state = getState();
  const existing = state.dailyCheckins.filter(c => c.date !== checkin.date);
  setState({ dailyCheckins: [...existing, checkin] });
}
