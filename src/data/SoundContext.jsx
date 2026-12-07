import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import soundEngine, { DEFAULT_VOLUME, SOUND_IDS } from './soundEngine';

const VOLUME_STORAGE_KEY = 'lulla-sound-volume';
const TIMER_FADE_SECONDS = 30;

const SoundContext = createContext(null);

function loadStoredVolume() {
  try {
    const raw = localStorage.getItem(VOLUME_STORAGE_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_VOLUME;
}

export function SoundProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSound, setActiveSound] = useState('brown');
  const [volume, setVolumeState] = useState(loadStoredVolume);
  const [timerMinutes, setTimerMinutes] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(null);

  const endTimeRef = useRef(null);
  const timerFadeStartedRef = useRef(false);

  // Sync initial/updated volume into the Web Audio engine
  useEffect(() => {
    soundEngine.setVolume(volume);
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(volume));
    } catch {
      // ignore storage errors
    }
  }, [volume]);

  // Dispose audio engine only when provider unmounts (app teardown)
  useEffect(() => {
    return () => {
      soundEngine.dispose();
    };
  }, []);

  // Countdown tick with wall-clock accuracy and smooth 30s fade-out at timer end
  useEffect(() => {
    if (!isPlaying || timerMinutes === null) {
      endTimeRef.current = null;
      timerFadeStartedRef.current = false;
      return;
    }

    if (!endTimeRef.current) {
      endTimeRef.current = Date.now() + timerMinutes * 60 * 1000;
    }

    const tick = () => {
      if (!endTimeRef.current) return;
      const msLeft = endTimeRef.current - Date.now();
      const secLeft = Math.max(0, Math.ceil(msLeft / 1000));

      if (secLeft <= 0) {
        endTimeRef.current = null;
        timerFadeStartedRef.current = false;
        soundEngine.stop({ fadeOutSeconds: 0.25 });
        setIsPlaying(false);
        setRemainingSeconds(null);
        return;
      }

      if (secLeft <= TIMER_FADE_SECONDS && !timerFadeStartedRef.current) {
        timerFadeStartedRef.current = true;
        soundEngine.beginFadeOut(Math.max(1, msLeft / 1000));
      }

      setRemainingSeconds(secLeft);
    };

    tick();
    const intervalId = window.setInterval(tick, 500);
    return () => window.clearInterval(intervalId);
  }, [isPlaying, timerMinutes]);

  const play = useCallback((soundId) => {
    const targetId = soundId && SOUND_IDS.includes(soundId) ? soundId : activeSound || 'brown';
    soundEngine.setVolume(volume);
    soundEngine.play(targetId, { fadeInSeconds: 0.8 });
    timerFadeStartedRef.current = false;

    if (timerMinutes !== null) {
      if (!isPlaying || !endTimeRef.current) {
        const durationSec = timerMinutes * 60;
        endTimeRef.current = Date.now() + durationSec * 1000;
        setRemainingSeconds(durationSec);
      }
    } else {
      endTimeRef.current = null;
      setRemainingSeconds(null);
    }

    setActiveSound(targetId);
    setIsPlaying(true);
  }, [activeSound, isPlaying, volume, timerMinutes]);

  const stop = useCallback(() => {
    endTimeRef.current = null;
    timerFadeStartedRef.current = false;
    soundEngine.stop({ fadeOutSeconds: 1.2 });
    setIsPlaying(false);
    setRemainingSeconds(timerMinutes !== null ? timerMinutes * 60 : null);
  }, [timerMinutes]);

  const toggle = useCallback((soundId) => {
    if (soundId && SOUND_IDS.includes(soundId)) {
      if (isPlaying && activeSound === soundId) {
        stop();
      } else {
        play(soundId);
      }
      return;
    }

    if (isPlaying) {
      stop();
    } else {
      play(activeSound || 'brown');
    }
  }, [isPlaying, activeSound, play, stop]);

  const setVolume = useCallback((nextVolume) => {
    const clamped = Math.max(0, Math.min(1, Number(nextVolume) || 0));
    setVolumeState(clamped);
  }, []);

  const setTimer = useCallback((minutes) => {
    const normalized = minutes === null || minutes === 0 ? null : Number(minutes);
    setTimerMinutes(normalized);

    if (timerFadeStartedRef.current && isPlaying) {
      timerFadeStartedRef.current = false;
      soundEngine.cancelFadeOut(0.5);
    }

    if (normalized === null) {
      endTimeRef.current = null;
      setRemainingSeconds(null);
    } else {
      const sec = normalized * 60;
      setRemainingSeconds(sec);
      endTimeRef.current = isPlaying ? Date.now() + sec * 1000 : null;
    }
  }, [isPlaying]);

  return (
    <SoundContext.Provider
      value={{
        isPlaying,
        activeSound,
        volume,
        timerMinutes,
        remainingSeconds,
        play,
        stop,
        toggle,
        setVolume,
        setTimer,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return ctx;
}
