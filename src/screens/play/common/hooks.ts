import { useState } from 'react';

import { ActionTypes } from '@/constants';
import { GroupRules, type IGameState } from '@/game';
import { useLanguage } from '@/hooks';
import { useGameStore } from '@/stores';
import { PickSteps } from './constants';
import { type IPicked } from './types';

/** Taking cards: who is next, whose card is open, and what OK or a new word does. */
export const useCardPicking = (opts: { game: IGameState }) => {
  const { game } = opts;
  const language = useLanguage();
  const dispatch = useGameStore((state) => {
    return state.dispatch;
  });
  const pickQueue = useGameStore((state) => {
    return state.pickQueue;
  });
  const startGame = useGameStore((state) => {
    return state.startGame;
  });
  const [picked, setPicked] = useState<IPicked | null>(null);
  const [announced, setAnnounced] = useState<string | null>(null);

  const taken = game.players
    .filter((player) => {
      return player.revealed;
    })
    .map((player) => {
      return player.name;
    });
  const seat = game.players.findIndex((player) => {
    return player.id === picked?.playerId;
  });
  // Group games call members up in a random order, so nobody types a name.
  const nextName = GroupRules.getUnclaimedNames({ names: pickQueue, takenNames: taken })[0];

  const pick = (card: { playerId: string }) => {
    setPicked({
      playerId: card.playerId,
      step: nextName ? PickSteps.WORD : PickSteps.NAME,
      name: nextName ?? '',
    });
  };

  const dismiss = () => {
    setPicked(null);
  };

  const confirm = () => {
    if (!picked) {
      return;
    }

    dispatch({
      action: { type: ActionTypes.CONFIRM_CARD, playerId: picked.playerId, name: picked.name },
    });
    setPicked(null);
  };

  const closeCall = () => {
    setAnnounced(nextName);
  };

  const changeWord = () => {
    startGame({ language });
    setPicked(null);
    setAnnounced(null);
  };

  return {
    takenNames: taken,
    nextName,
    nextSeat: game.players.findIndex((player) => {
      return !player.revealed;
    }),
    isCalling: nextName !== undefined && announced !== nextName && picked === null,
    picked,
    seat,
    player: seat >= 0 ? game.players[seat] : null,
    pick,
    change: setPicked,
    dismiss,
    confirm,
    closeCall,
    changeWord,
  };
};
