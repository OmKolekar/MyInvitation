import { useShehnaiAudio } from '../hooks/useShehnaiAudio.ts';

interface AudioToggleProps {
  playLabel: string;
  muteLabel: string;
  ariaLabel: string;
}

export function AudioToggle({ playLabel, muteLabel, ariaLabel }: AudioToggleProps) {
  const { isPlaying, toggleAudio } = useShehnaiAudio();

  return (
    <button
      type="button"
      className="footer-btn"
      aria-pressed={isPlaying}
      aria-label={ariaLabel}
      onClick={toggleAudio}
    >
      {isPlaying ? `♫ ${muteLabel}` : `♪ ${playLabel}`}
    </button>
  );
}
