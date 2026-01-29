import { useCallback, useRef, useState } from 'react';

const DOT_DURATION = 0.06;
const DASH_DURATION = DOT_DURATION * 3;
const SYMBOL_SPACE = DOT_DURATION;
const LETTER_SPACE = DOT_DURATION * 3;
const WORD_SPACE = DOT_DURATION * 7;
const FREQUENCY = 600;

export const useAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentChar, setCurrentChar] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const calculateDuration = (morse: string): number => {
    let duration = 0;
    for (const symbol of morse) {
      if (symbol === '.') {
        duration += DOT_DURATION + SYMBOL_SPACE;
      } else if (symbol === '-') {
        duration += DASH_DURATION + SYMBOL_SPACE;
      } else if (symbol === ' ') {
        duration += LETTER_SPACE - SYMBOL_SPACE;
      } else if (symbol === '/') {
        duration += WORD_SPACE - SYMBOL_SPACE;
      }
    }
    return duration;
  };

  const playMorse = useCallback((morse: string, char?: string) => {
    // cancel any existing playback
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // close existing context if any
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }

    const context = new AudioContext();
    audioContextRef.current = context;

    setIsPlaying(true);
    setCurrentChar(char || null);

    let startTime = context.currentTime;

    const playTone = (duration: number) => {
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(context.destination);

      oscillator.frequency.value = FREQUENCY;
      oscillator.type = 'sine';

      // fade in/out to avoid those nasty audio clicks
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.5, startTime + 0.01);
      gainNode.gain.setValueAtTime(0.5, startTime + duration - 0.01);
      gainNode.gain.linearRampToValueAtTime(0, startTime + duration);

      oscillator.start(startTime);
      oscillator.stop(startTime + duration);

      startTime += duration + SYMBOL_SPACE;
    };

    morse.split('').forEach(symbol => {
      if (symbol === '.') {
        playTone(DOT_DURATION);
      } else if (symbol === '-') {
        playTone(DASH_DURATION);
      } else if (symbol === ' ') {
        startTime += LETTER_SPACE - SYMBOL_SPACE;
      } else if (symbol === '/') {
        startTime += WORD_SPACE - SYMBOL_SPACE;
      }
    });

    // calculate total duration and reset state after playback
    const totalDuration = calculateDuration(morse);
    timeoutRef.current = setTimeout(
      () => {
        setIsPlaying(false);
        setCurrentChar(null);
      },
      totalDuration * 1000 + 100
    );
  }, []);

  const stopPlayback = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsPlaying(false);
    setCurrentChar(null);
  }, []);

  return {
    playMorse,
    stopPlayback,
    isPlaying,
    currentChar,
  };
};
