import React, { useState } from 'react';

import { AppRoutes, Phases, type TPhase } from '@/constants';
import { type IGameState } from '@/game';
import { useArmInputGuard, useGameSounds } from '@/hooks';
import { useGameStore } from '@/stores';
import { Navigate } from 'react-router-dom';
import { Cards } from './composition/Cards';
import { Describe } from './composition/Describe';
import { Result } from './composition/Result';
import { Vote } from './composition/Vote';

const renderVote = (game: IGameState) => {
  return <Vote game={game} />;
};

const PHASE_VIEWS: Record<TPhase, (game: IGameState) => React.ReactNode> = {
  [Phases.REVEAL]: (game) => {
    return <Cards game={game} />;
  },
  // Fresh state per ordering so a re-described round starts clean.
  [Phases.DESCRIBE]: (game) => {
    return <Describe key={game.speakingOrder.join()} game={game} />;
  },
  [Phases.VOTE]: renderVote,
  [Phases.GUESS]: renderVote,
  [Phases.ELIMINATION]: renderVote,
  [Phases.FINISHED]: (game) => {
    return game.winner ? <Result game={game} winner={game.winner} /> : null;
  },
};

export const PlayScreen: React.FC = () => {
  const game = useGameStore((state) => {
    return state.game;
  });

  // Whoever ends the game shown here goes somewhere themselves: a redirect would override them.
  const [hadGame] = useState(game !== null);

  useGameSounds();
  useArmInputGuard(game?.phase);

  if (!game) {
    return hadGame ? null : <Navigate to={AppRoutes.SETUP} replace />;
  }

  return PHASE_VIEWS[game.phase](game);
};
