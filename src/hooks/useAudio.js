// src/hooks/useAudio.js
import { useCallback, useEffect } from 'react';
import {
  narrate as coreNarrate,
  stopAllAudio,
  preloadNarration,
  sounds as coreSounds,
  say,
  ask,
  cheer,
  emphasize,
  think,
  celebrate,
  instruct,
  encourage,
} from '../utils/audio.js';

export function useAudio(audioEnabled = true) {
  useEffect(() => {
    if (!audioEnabled) {
      stopAllAudio();
    }
  }, [audioEnabled]);

  const narrate = useCallback(
    (segments) => {
      if (!audioEnabled) return;
      return coreNarrate(segments, audioEnabled);
    },
    [audioEnabled]
  );

  const stopAll = useCallback(() => {
    stopAllAudio();
  }, []);

  const sounds = {
    click:   () => coreSounds.click(audioEnabled),
    correct: () => coreSounds.correct(audioEnabled),
    wrong:   () => coreSounds.wrong(audioEnabled),
    badge:   () => coreSounds.badge(audioEnabled),
    streak:  () => coreSounds.streak(audioEnabled),
    levelUp: () => coreSounds.levelUp(audioEnabled),
    defeat:  () => coreSounds.defeat(audioEnabled),
  };

  return {
    narrate,
    stopAll,
    preloadNarration,
    sounds,
    say,
    ask,
    cheer,
    emphasize,
    think,
    celebrate,
    instruct,
    encourage,
  };
}

export default useAudio;
