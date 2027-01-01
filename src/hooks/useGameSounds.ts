import { useEffect, useRef } from 'react';

import { Phases, Sounds } from '@/constants';
import { useSound } from '@/hooks/useSound';
import { useGameStore } from '@/stores';

/** Plays a sound when a card is revealed, when someone is voted out and when the game ends. */
export const useGameSounds = () => {
  const play = useSound();
  const phase = useGameStore((state) => {
    return state.game?.phase;
  });
  const revealed = useGameStore((state) => {
    const players = state.game?.players ?? [];

    return players.filter((player) => {
      return player.revealed;
    }).length;
  });
  const previous = useRef({ phase, revealed });

  useEffect(() => {
    const before = previous.current;
    previous.current = { phase, revealed };

    if (revealed > before.revealed) {
      play({ sound: Sounds.FLIP });
    }

    if (phase !== before.phase && phase === Phases.ELIMINATION) {
      play({ sound: Sounds.ELIMINATE });
    }

    if (phase !== before.phase && phase === Phases.FINISHED) {
      play({ sound: Sounds.WIN });
    }

    return () => {};
  }, [phase, revealed, play]);
};
