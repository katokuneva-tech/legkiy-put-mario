'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getState } from '@/lib/store';
import CravingTracker from './CravingTracker';

export default function CravingTrackerWrapper() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const state = getState();
    setShow(!!state.trigger);
  }, []);

  // Hide on home page and quiz
  const basePath = '/legkiy-put-mario';
  const isHomePage = pathname === basePath || pathname === basePath + '/' || pathname === '/' || pathname === '';
  const isQuiz = pathname?.endsWith('/quiz');

  if (!show || isHomePage || isQuiz) return null;
  return <CravingTracker />;
}
