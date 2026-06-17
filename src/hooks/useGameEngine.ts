import confetti from 'canvas-confetti';
import { useCallback } from 'react';

// Optional sound effects (mocked)
const playSound = (type: 'xp' | 'coin' | 'levelUp') => {
  // In a real app, you would play audio files here
  // const audio = new Audio(`/sounds/${type}.mp3`);
  // audio.play();
  console.log(`[GameEngine] Played sound: ${type}`);
};

export function useGameEngine() {
  const triggerConfetti = useCallback((type: 'standard' | 'explosion' = 'standard') => {
    if (type === 'explosion') {
      const duration = 2000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#B6F09C', '#FFB86C', '#FFD5E5']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#B6F09C', '#FFB86C', '#FFD5E5']
        });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    } else {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#A9D6FF', '#FFD5E5', '#B6F09C']
      });
    }
  }, []);

  const awardXP = useCallback((amount: number) => {
    triggerConfetti('standard');
    playSound('xp');
    // Here you would dispatch to global state or context
    console.log(`[GameEngine] Awarded ${amount} XP`);
  }, [triggerConfetti]);

  const awardCoins = useCallback((amount: number) => {
    // Custom yellow/gold confetti
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#FFB86C', '#FFD700']
    });
    playSound('coin');
    console.log(`[GameEngine] Awarded ${amount} Coins`);
  }, []);

  const triggerLevelUp = useCallback(() => {
    triggerConfetti('explosion');
    playSound('levelUp');
    console.log(`[GameEngine] LEVEL UP!`);
  }, [triggerConfetti]);

  return {
    triggerConfetti,
    awardXP,
    awardCoins,
    triggerLevelUp
  };
}
