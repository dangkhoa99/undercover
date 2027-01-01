import React from 'react';

import { GroupRules, type IGameState, type IGroup, ScoreRules } from '@/game';
import { ResultClasses } from '../common/result-classes';
import { ScoreRow } from './ScoreRow';

interface IProps {
  game: IGameState;
  /** When set, totals are the group's running scores instead of this game's gains. */
  group?: IGroup;
  /** While true the rows stay hidden (splash still showing). */
  hidden: boolean;
}

export const ScoreBoard: React.FC<IProps> = ({ game, group, hidden }) => {
  const gains = ScoreRules.getScores({ state: game });
  const totals = Object.fromEntries(
    game.players.map((player) => {
      const total = group
        ? GroupRules.getMemberScore({ group, name: player.name })
        : gains[player.id];

      return [player.id, total];
    }),
  );
  const ranked = [...game.players].sort((a, b) => {
    return totals[b.id] - totals[a.id];
  });
  const best = Math.max(1, ...Object.values(totals));

  return (
    <ul className={ResultClasses.board()}>
      {ranked.map((player, rank) => {
        const elimination = game.history.find((entry) => {
          return entry.playerId === player.id;
        });

        return (
          <ScoreRow
            key={player.id}
            player={player}
            index={game.players.indexOf(player)}
            rank={rank}
            total={totals[player.id]}
            gain={gains[player.id]}
            best={best}
            outRound={elimination?.round}
            hidden={hidden}
          />
        );
      })}
    </ul>
  );
};
