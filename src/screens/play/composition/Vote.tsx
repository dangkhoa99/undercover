import React, { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ActionTypes, Phases } from '@/constants';
import { type IGameState, RoundRules } from '@/game';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';
import { EliminationDialog } from './EliminationDialog';
import { GuessDialog } from './GuessDialog';
import { PhaseFrame } from './PhaseFrame';
import { PlayerCell } from './PlayerCell';
import { VoteDialog } from './VoteDialog';

interface IProps {
  game: IGameState;
}

/**
 * Open vote: the group points fingers together, the host ousts the chosen player. Also the
 * backdrop of the elimination and guess dialogs, so the grid stays put while they show.
 */
export const Vote: React.FC<IProps> = ({ game }) => {
  const { t } = useTranslation();
  const dispatch = useGameStore((state) => {
    return state.dispatch;
  });
  const [targetId, setTargetId] = useState<string | null>(null);

  const targetSeat = game.players.findIndex((player) => {
    return player.id === targetId;
  });
  const target = game.players[targetSeat];
  const isVoting = game.phase === Phases.VOTE;

  const handleSelect = (opts: { playerId: string }) => {
    setTargetId(opts.playerId);
  };

  const handleCancel = () => {
    setTargetId(null);
  };

  const handleDescribeAgain = () => {
    dispatch({ action: { type: ActionTypes.DESCRIBE_AGAIN } });
  };

  const handleEliminate = () => {
    if (!target) {
      return;
    }

    dispatch({ action: { type: ActionTypes.ELIMINATE, playerId: target.id } });
    setTargetId(null);
  };

  return (
    <PhaseFrame
      game={game}
      title={t('play.vote.title')}
      subtitle={t('play.vote.hint')}
      footer={
        <Button
          size="lg"
          variant="secondary"
          className={PlayClasses.footerButton()}
          disabled={!isVoting}
          onClick={handleDescribeAgain}
        >
          {t('play.vote.describeAgain')}
        </Button>
      }
    >
      <ul className={PlayClasses.seats()}>
        {RoundRules.getSeatingOrder({ state: game }).map((player) => {
          return (
            <PlayerCell
              key={player.id}
              player={player}
              seat={game.players.indexOf(player)}
              onSelect={isVoting ? handleSelect : undefined}
              badge={
                <Badge aria-hidden className={PlayClasses.eliminateBadge()}>
                  {t('play.vote.eliminate')}
                </Badge>
              }
            />
          );
        })}
      </ul>

      <VoteDialog
        open={isVoting && target !== undefined}
        name={target?.name}
        seat={targetSeat}
        onCancel={handleCancel}
        onEliminate={handleEliminate}
      />

      {game.phase === Phases.GUESS ? <GuessDialog game={game} /> : null}

      {game.phase === Phases.ELIMINATION ? <EliminationDialog game={game} /> : null}
    </PhaseFrame>
  );
};
