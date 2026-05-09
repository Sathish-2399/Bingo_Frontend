import { useRef } from "react";

function playTone(audioContext, frequency, duration, type = "sine", gainValue = 0.03) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.value = gainValue;
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

export function useSound() {
  const contextRef = useRef(null);

  const getContext = async () => {
    if (!window.AudioContext && !window.webkitAudioContext) {
      return null;
    }

    if (!contextRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      contextRef.current = new Ctx();
    }

    if (contextRef.current.state === "suspended") {
      await contextRef.current.resume();
    }

    return contextRef.current;
  };

  const playClick = async () => {
    const ctx = await getContext();
    if (!ctx) return;
    playTone(ctx, 440, 0.08, "triangle");
    setTimeout(() => playTone(ctx, 660, 0.08, "triangle"), 70);
  };

  const playWin = async () => {
    const ctx = await getContext();
    if (!ctx) return;
    [523, 659, 784, 1046].forEach((freq, index) => {
      setTimeout(() => playTone(ctx, freq, 0.22, "sawtooth", 0.04), index * 120);
    });
  };

  return { playClick, playWin };
}
