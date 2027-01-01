import React, { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AppRoutes, RoleClasses, Roles, TeamKeys, type TTeam } from '@/constants';
import { type IGameState } from '@/game';
import { useGo, useLanguage } from '@/hooks';
import { useGameStore } from '@/stores';
import { ArrowRight, House } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ResultClasses } from '../common/result-classes';
import { PhaseFrame } from './PhaseFrame';
import { ScoreBoard } from './ScoreBoard';
import { WinnerSplash } from './WinnerSplash';

interface IProps {
  game: IGameState;
  winner: TTeam;
}

export const Result: React.FC<IProps> = ({ game, winner }) => {
  const { t } = useTranslation();
  const language = useLanguage();
  const go = useGo();
  const group = useGameStore((state) => {
    return state.groups.find((other) => {
      return other.id === state.groupId;
    });
  });
  const startGame = useGameStore((state) => {
    return state.startGame;
  });
  const endGame = useGameStore((state) => {
    return state.endGame;
  });
  const [isSplashing, setSplashing] = useState(true);
  const title = t(TeamKeys.WINS[winner]);

  const handleHome = () => {
    endGame();
    go({ to: AppRoutes.HOME });
  };

  const handlePlayAgain = () => {
    startGame({ language });
  };

  return (
    <PhaseFrame
      game={game}
      title={title}
      footer={
        <div className="grid grid-cols-2 gap-3">
          <Button size="lg" variant="outline" className="h-12 text-base" onClick={handleHome}>
            <House aria-hidden data-icon="inline-start" />
            {t('play.result.home')}
          </Button>

          <Button size="lg" className="h-12 text-base" onClick={handlePlayAgain}>
            {t('play.result.playAgain')}
            <ArrowRight aria-hidden data-icon="inline-end" />
          </Button>
        </div>
      }
    >
      <Card size="sm">
        <CardContent className={ResultClasses.words()}>
          <div>
            <p className="text-sm text-muted-foreground">{t('play.result.civilianWord')}</p>

            <p className={ResultClasses.word({ color: RoleClasses.TEXT[Roles.CIVILIAN] })}>
              {game.civilianWord}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">{t('play.result.undercoverWord')}</p>

            <p className={ResultClasses.word({ color: RoleClasses.TEXT[Roles.UNDERCOVER] })}>
              {game.undercoverWord}
            </p>
          </div>
        </CardContent>
      </Card>

      <ScoreBoard game={game} group={group} hidden={isSplashing} />

      <WinnerSplash winner={winner} title={title} open={isSplashing} onOpenChange={setSplashing} />
    </PhaseFrame>
  );
};
