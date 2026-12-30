import { useCountdown } from '../hooks/useCountdown.ts';
import type { UiDictionary } from '../i18n/types.ts';

interface CountdownSealProps {
  isoTimestamp: string;
  copy: UiDictionary['hero'];
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownSeal({ isoTimestamp, copy }: CountdownSealProps) {
  const { days, hours, minutes, seconds, isComplete } = useCountdown(isoTimestamp);

  return (
    <div className="countdown-seal" aria-live="polite">
      <p className="countdown-heading">{copy.countdownTitle}</p>
      {isComplete ? (
        <p>{copy.countdownPassed}</p>
      ) : (
        <div className="countdown-grid">
          <div className="countdown-cell">
            <span className="countdown-value">{padTwo(days)}</span>
            <span className="countdown-label">{copy.countdownUnits.days}</span>
          </div>
          <div className="countdown-cell">
            <span className="countdown-value">{padTwo(hours)}</span>
            <span className="countdown-label">{copy.countdownUnits.hours}</span>
          </div>
          <div className="countdown-cell">
            <span className="countdown-value">{padTwo(minutes)}</span>
            <span className="countdown-label">{copy.countdownUnits.minutes}</span>
          </div>
          <div className="countdown-cell">
            <span className="countdown-value">{padTwo(seconds)}</span>
            <span className="countdown-label">{copy.countdownUnits.seconds}</span>
          </div>
        </div>
      )}
    </div>
  );
}
