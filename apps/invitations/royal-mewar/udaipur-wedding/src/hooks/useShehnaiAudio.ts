import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Pure Web Audio API tanpura/shehnai-inspired harmonic drone (Sa-Pa-Sa).
 * Muted by default and strictly user-initiated; requires zero external media files.
 */
export function useShehnaiAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  const stopAudio = useCallback(() => {
    const ctx = contextRef.current;
    const masterGain = gainRef.current;
    if (ctx && masterGain) {
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
    }
    window.setTimeout(() => {
      for (const osc of oscillatorsRef.current) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already stopped oscillators.
        }
      }
      oscillatorsRef.current = [];
      if (contextRef.current) {
        void contextRef.current.close();
        contextRef.current = null;
      }
      gainRef.current = null;
    }, 220);
    setIsPlaying(false);
  }, []);

  const startAudio = useCallback(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const AudioCtx = window.AudioContext;
    if (!AudioCtx) {
      return;
    }

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 680;

    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.setTargetAtTime(0.045, ctx.currentTime, 0.45);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Sa (146.83 Hz D3), Pa (220 Hz A3), Upper Sa (293.66 Hz D4)
    const frequencies: Array<{ hz: number; type: OscillatorType }> = [
      { hz: 146.83, type: 'triangle' },
      { hz: 220.0, type: 'sine' },
      { hz: 293.66, type: 'sine' }
    ];

    const created: OscillatorNode[] = [];
    for (const voice of frequencies) {
      const osc = ctx.createOscillator();
      osc.type = voice.type;
      osc.frequency.value = voice.hz;
      osc.connect(filter);
      osc.start();
      created.push(osc);
    }

    contextRef.current = ctx;
    gainRef.current = masterGain;
    oscillatorsRef.current = created;
    setIsPlaying(true);
  }, []);

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  }, [isPlaying, startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      for (const osc of oscillatorsRef.current) {
        try {
          osc.stop();
        } catch {
          // Ignore cleanup errors.
        }
      }
      if (contextRef.current) {
        void contextRef.current.close();
      }
    };
  }, []);

  return { isPlaying, toggleAudio };
}
