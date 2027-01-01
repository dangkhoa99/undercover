import React from 'react';

import { type IGameState, NameRules } from '@/game';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { useCardPicking } from '../common/hooks';
import { CallDialog } from './CallDialog';
import { CardGrid } from './CardGrid';
import { ChangeWordButton } from './ChangeWordButton';
import { PhaseFrame } from './PhaseFrame';
import { PickDialog } from './PickDialog';
import { RepeatWarning } from './RepeatWarning';

interface IProps {
  game: IGameState;
}

/**
 * Each player takes one face-down card, enters their name and sees their word.
 * Nothing is committed to the game until the word dialog is dismissed with OK.
 */
export const Cards: React.FC<IProps> = ({ game }) => {
  const { t } = useTranslation();
  const isWordRepeated = useGameStore((state) => {
    return state.isWordRepeated;
  });
  const picking = useCardPicking({ game });
  const nameError = picking.picked
    ? NameRules.getProblem({ name: picking.picked.name, takenNames: picking.takenNames })
    : null;

  return (
    <PhaseFrame
      game={game}
      title={picking.nextName ?? t('play.cards.player', { n: picking.takenNames.length + 1 })}
      subtitle={t('play.cards.pick')}
      footer={
        <div className="flex flex-col gap-2">
          {isWordRepeated && picking.takenNames.length === 0 ? <RepeatWarning /> : null}

          <ChangeWordButton onConfirm={picking.changeWord} />
        </div>
      }
    >
      <CardGrid players={game.players} onPick={picking.pick} />

      <CallDialog
        open={picking.isCalling}
        name={picking.nextName}
        seat={picking.nextSeat}
        onClose={picking.closeCall}
      />

      <PickDialog
        picked={picking.picked}
        player={picking.player}
        seat={picking.seat}
        nameError={nameError}
        onChange={picking.change}
        onDismiss={picking.dismiss}
        onConfirm={picking.confirm}
      />
    </PhaseFrame>
  );
};
