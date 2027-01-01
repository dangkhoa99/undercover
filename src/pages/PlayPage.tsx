import React from 'react';

import { CardsScreen } from '@/components/game/CardsScreen';
import { DescribeScreen } from '@/components/game/DescribeScreen';
import { ResultScreen } from '@/components/game/ResultScreen';
import { VoteScreen } from '@/components/game/VoteScreen';
import { AppRoutes, Phases, type TPhase } from '@/constants';
import { type IGameState } from '@/game';
import { useGameSounds } from '@/hooks/useGameSounds';
import { useGameStore } from '@/stores';
import { Navigate } from 'react-router-dom';

const SCREENS: Record<TPhase, (game: IGameState) => React.ReactElement> = {
  [Phases.REVEAL]: () => <CardsScreen />,
  // Fresh state per ordering so a re-described round starts clean.
  [Phases.DESCRIBE]: (game) => <DescribeScreen key={game.speakingOrder.join()} />,
  [Phases.VOTE]: () => <VoteScreen />,
  [Phases.GUESS]: () => <VoteScreen />,
  [Phases.ELIMINATION]: () => <VoteScreen />,
  [Phases.FINISHED]: () => <ResultScreen />,
};

export const PlayPage: React.FC = () => {
  const game = useGameStore((s) => s.game);

  useGameSounds();

  if (!game) {
    return <Navigate to={AppRoutes.SETUP} replace />;
  }

  return SCREENS[game.phase](game);
};
