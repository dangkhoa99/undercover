import React from 'react';

import { PlayerDialog } from '@/components/game/PlayerDialog';
import { Button } from '@/components/ui/button';
import { ActionTypes, RoleClasses, RoleKeys } from '@/constants';
import { cn } from '@/helpers/class-name';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';

/** Announces who was ousted and which role they held. */
export const EliminationDialog: React.FC = () => {
  const { t } = useTranslation();
  const game = useGameStore((s) => s.game);
  const dispatch = useGameStore((s) => s.dispatch);

  const last = game?.history.at(-1);

  if (!game || !last) {
    return null;
  }

  const seat = game.players.findIndex((p) => p.id === last.playerId);
  const ousted = game.players[seat];

  if (!ousted) {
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
        last.guess !== null && t('play.elimination.wrongGuess', { guess: last.guess.trim() || '—' })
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
