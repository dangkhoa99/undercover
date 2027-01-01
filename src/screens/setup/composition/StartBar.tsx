import React from 'react';

import { Button } from '@/components/ui/button';
import { AppRoutes, RoleSetupProblemKeys } from '@/constants';
import { RoleSetup } from '@/game';
import { useGo, useLanguage } from '@/hooks';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { SetupClasses } from '../common/classes';

/** Start button, with the reason when the setup cannot be played. */
export const StartBar: React.FC = () => {
  const { t } = useTranslation();
  const language = useLanguage();
  const go = useGo();
  const count = useGameStore((state) => {
    return state.playerCount;
  });
  const storedRoles = useGameStore((state) => {
    return state.roleConfig;
  });
  const startGame = useGameStore((state) => {
    return state.startGame;
  });

  const problem = RoleSetup.getProblem({
    playerCount: count,
    roleConfig: storedRoles ?? RoleSetup.getSuggested({ playerCount: count }),
  });

  const handleStart = () => {
    startGame({ language });
    go({ to: AppRoutes.PLAY });
  };

  return (
    <div className="flex flex-col gap-2">
      {problem ? (
        <p role="alert" className={SetupClasses.error()}>
          {t(RoleSetupProblemKeys.MESSAGE[problem])}
        </p>
      ) : null}

      <Button
        size="lg"
        className="h-12 text-base"
        disabled={problem !== null}
        onClick={handleStart}
      >
        {t('setup.start')}
      </Button>
    </div>
  );
};
