'use client';

import { useEffect, useState } from 'react';
import { getState } from '@/lib/store';
import CravingTracker from './CravingTracker';

export default function CravingTrackerWrapper() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const state = getState();
    // Only show tracker after quiz is completed
    setShow(!!state.trigger);
  }, []);

  if (!show) return null;
  return <CravingTracker />;
}
