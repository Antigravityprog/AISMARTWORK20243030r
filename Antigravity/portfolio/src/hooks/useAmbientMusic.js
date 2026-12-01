import { useState, useEffect, useRef, useCallback } from 'react';

const STORAGE_KEY = 'portfolio_music_enabled';

/**
 * Ambient music controller.
 * - Initially configured as ON unless explicitly turned off by the user.
 * - Uses a gentle Web Audio API harmonic pad by default (no external file required),
 *   or plays `audioSrc` if provided.
 * - Gracefully handles browser autoplay restrictions by waiting for the user's
 *   first interaction without blocking browsing.
 */
export function useAmbientMusic(audioSrc = null) {
  const [enabled, setEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'false') return false;
      if (saved === 'true') return true;
    } catch {
      // Ignore storage errors
    }
    return true;
  });

  const [status, setStatus] = useState('idle'); // 'playing' | 'awaiting-interaction' | 'off'
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const oscillatorsRef = useRef([]);
  const chordTimerRef = useRef(null);
  const audioElRef = useRef(null);
  const toggleBtnRef = useRef(null);

  const stopAudioEngine = useCallback(() => {
    if (chordTimerRef.current) {
      clearInterval(chordTimerRef.current);
      chordTimerRef.current = null;
    }

    if (audioElRef.current) {
      audioElRef.current.pause();
    }

    const ctx = ctxRef.current;
    const gain = masterGainRef.current;
    if (ctx && gain && ctx.state === 'running') {
      try {
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.18);
      } catch {
        // Ignore gain ramp errors
      }
      ctx.suspend().catch(() => {});
    }
  }, []);

  const initWebAudioPad = useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 680;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Gentle warm minimal progression (Cmaj9 -> Am9 -> Fmaj9 -> G6)
      const chords = [
        [130.81, 196.0, 246.94, 293.66],
        [110.0, 164.81, 246.94, 261.63],
        [87.31, 130.81, 164.81, 220.0],
        [98.0, 146.83, 196.0, 246.94]
      ];

      const oscs = chords[0].map((freq, idx) => {
        const osc = ctx.createOscillator();
        const voiceGain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        voiceGain.gain.value = idx === 0 ? 0.28 : 0.16;
        osc.connect(voiceGain);
        voiceGain.connect(filter);
        osc.start();
        return osc;
      });

      let step = 0;
      chordTimerRef.current = setInterval(() => {
        if (!ctxRef.current || ctxRef.current.state !== 'running') return;
        step = (step + 1) % chords.length;
        const now = ctxRef.current.currentTime;
        oscs.forEach((osc, idx) => {
          osc.frequency.setTargetAtTime(chords[step][idx], now, 0.8);
        });
      }, 4800);

      ctxRef.current = ctx;
      masterGainRef.current = masterGain;
      oscillatorsRef.current = oscs;
    }

    return ctxRef.current;
  }, []);

  const attemptStart = useCallback(async () => {
    if (!enabledRef.current) {
      setStatus('off');
      return false;
    }

    if (audioSrc) {
      try {
        if (!audioElRef.current) {
          const audio = new Audio(audioSrc);
          audio.loop = true;
          audio.volume = 0.25;
          audioElRef.current = audio;
        }
        await audioElRef.current.play();
        if (enabledRef.current) {
          setStatus('playing');
          return true;
        }
        audioElRef.current.pause();
        return false;
      } catch {
        if (enabledRef.current) {
          setStatus('awaiting-interaction');
        }
        return false;
      }
    }

    const ctx = initWebAudioPad();
    if (!ctx) {
      setStatus('off');
      return false;
    }

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state === 'running' && enabledRef.current) {
        const gain = masterGainRef.current;
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setTargetAtTime(0.055, ctx.currentTime, 0.5);
        setStatus('playing');
        return true;
      }
    } catch {
      // Autoplay blocked
    }

    if (enabledRef.current) {
      setStatus('awaiting-interaction');
    }
    return false;
  }, [audioSrc, initWebAudioPad]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch {
      // Ignore storage errors
    }

    if (!enabled) {
      stopAudioEngine();
      setStatus('off');
      return undefined;
    }

    let cancelled = false;
    let listenersAttached = false;

    const handleFirstInteraction = async (event) => {
      // If the user clicked the music toggle itself, let toggleMusic handle it
      if (toggleBtnRef.current && toggleBtnRef.current.contains(event.target)) {
        return;
      }
      if (!enabledRef.current || cancelled) return;
      const started = await attemptStart();
      if (started) {
        detachListeners();
      }
    };

    const attachListeners = () => {
      if (listenersAttached) return;
      listenersAttached = true;
      window.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
      window.addEventListener('keydown', handleFirstInteraction, { capture: true, passive: true });
      window.addEventListener('touchstart', handleFirstInteraction, { capture: true, passive: true });
    };

    const detachListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener('pointerdown', handleFirstInteraction, { capture: true });
      window.removeEventListener('keydown', handleFirstInteraction, { capture: true });
      window.removeEventListener('touchstart', handleFirstInteraction, { capture: true });
    };

    attemptStart().then((started) => {
      if (!cancelled && !started && enabledRef.current) {
        setStatus('awaiting-interaction');
        attachListeners();
      }
    });

    return () => {
      cancelled = true;
      detachListeners();
    };
  }, [enabled, attemptStart, stopAudioEngine]);

  useEffect(() => {
    return () => {
      stopAudioEngine();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, [stopAudioEngine]);

  const toggleMusic = useCallback(() => {
    setEnabled((prev) => !prev);
  }, []);

  return {
    musicEnabled: enabled,
    musicStatus: status,
    toggleMusic,
    toggleBtnRef
  };
}
