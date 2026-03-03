import { useCallback, useRef } from "react";

type WebkitAudioContextWindow = {
  webkitAudioContext?: typeof AudioContext;
};

export function useLampSound() {
  const hasPlayedSound = useRef(false);

  return useCallback(() => {
    if (hasPlayedSound.current) return;
    hasPlayedSound.current = true;

    const audioCtor =
      window.AudioContext || (window as WebkitAudioContextWindow).webkitAudioContext;

    if (!audioCtor) return;

    try {
      const audioContext = new audioCtor();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.type = "triangle";
      oscillator.frequency.value = 520;
      gainNode.gain.value = 0.0001;

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.start();

      gainNode.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.18);

      oscillator.stop(audioContext.currentTime + 0.2);
      oscillator.onended = () => {
        audioContext.close();
      };
    } catch {
      // Ignore sound failures; visual still proceeds.
    }
  }, []);
}
