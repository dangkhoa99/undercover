import React from 'react';

import { PlayerDialog } from '@/components/player-dialog';
import { Button } from '@/components/ui/button';
import { ActionTypes, RoleClasses, RoleKeys } from '@/constants';
import { type IGameState } from '@/game';
import { cn } from '@/helpers/class-name';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';

interface IProps {
  game: IGameState;
}

/** Announces who was ousted and which role they held. */
export const EliminationDialog: React.FC<IProps> = ({ game }) => {
  const { t } = useTranslation();
  const dispatch = useGameStore((state) => {
    return state.dispatch;
  });

  const last = game.history.at(-1);
  const seat = game.players.findIndex((player) => {
    return player.id === last?.playerId;
  });
  const ousted = game.players[seat];

  if (!last || !ousted) {
    return null;
  }

  const handleNext = () => {
    dispatch({ action: { type: ActionTypes.NEXT_ROUND } });
  };

  return (
    <PlayerDialog
      open
      outRole={last.role}
      name={ousted.name}
      seat={seat}
      title={t(RoleKeys.ELIMINATED[last.role])}
      description={
        last.guess === null
          ? null
          : t('play.elimination.wrongGuess', { guess: last.guess.trim() || '—' })
      }
      body={
        <>
          <p className="text-xl font-bold">{ousted.name}</p>

          <p className={cn('font-semibold', RoleClasses.TEXT[last.role])}>
            {t(RoleKeys.NAME[last.role])}
          </p>
        </>
      }
      actions={
        <Button size="lg" className="h-11" onClick={handleNext}>
          {t('play.elimination.next')}
        </Button>
      }
    />
  );
};
