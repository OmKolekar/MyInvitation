import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeRemaining(targetMs: number): CountdownState {
  const diffMs = targetMs - Date.now();
  if (diffMs <= 0 || Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

export function useCountdown(isoTimestamp: string): CountdownState {
  const targetMs = Date.parse(isoTimestamp);
  const [remaining, setRemaining] = useState<CountdownState>(() => computeRemaining(targetMs));

  useEffect(() => {
    setRemaining(computeRemaining(targetMs));
    const timerId = window.setInterval(() => {
      setRemaining(computeRemaining(targetMs));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetMs]);

  return remaining;
}
