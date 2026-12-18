"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const PreviewSoundContext = createContext({
  soundEnabled: true,
  toggleSound: () => {},
  playClick: () => {},
});

function playPreviewClick(audio: AudioContext | null) {
  if (audio?.state !== "running") return;

  const time = audio.currentTime;
  const pulse = audio.createOscillator();
  const gain = audio.createGain();

  pulse.type = "triangle";
  pulse.frequency.setValueAtTime(620, time);
  pulse.frequency.exponentialRampToValueAtTime(155, time + 0.022);
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(0.11, time + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.034);

  pulse.connect(gain).connect(audio.destination);
  pulse.start(time);
  pulse.stop(time + 0.035);
}

export function WorkPreviewSound({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!soundEnabled || !window.AudioContext) return;

    // Browsers generally require a click, tap, or key press before audio can play.
    function unlockSound() {
      const audio = (audioRef.current ??= new AudioContext());
      if (audio.state === "suspended") void audio.resume().catch(() => {});
    }

    window.addEventListener("pointerdown", unlockSound);
    window.addEventListener("keydown", unlockSound);
    if (navigator.userActivation?.hasBeenActive) unlockSound();

    return () => {
      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("keydown", unlockSound);
      const audio = audioRef.current;
      audioRef.current = null;
      if (audio) void audio.close().catch(() => {});
    };
  }, [soundEnabled]);

  return (
    <PreviewSoundContext.Provider value={{
      soundEnabled,
      toggleSound: () => setSoundEnabled((enabled) => !enabled),
      playClick: () => playPreviewClick(audioRef.current),
    }}>
      {children}
    </PreviewSoundContext.Provider>
  );
}

export function usePreviewSound() {
  return useContext(PreviewSoundContext);
}
