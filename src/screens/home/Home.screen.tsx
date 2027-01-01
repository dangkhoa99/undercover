import React from 'react';

import { AppHeader } from '@/components/app-header';
import { LanguageSwitcher } from '@/components/language-switcher';
import { SettingsButton } from '@/components/settings-button';
import { ElementIds, Phases } from '@/constants';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { HomeClasses } from './common/classes';
import { AppLogo } from './composition/AppLogo';
import { Menu } from './composition/Menu';

export const HomeScreen: React.FC = () => {
  const { t } = useTranslation();
  const hasGame = useGameStore((state) => {
    return state.game !== null && state.game.phase !== Phases.FINISHED;
  });

  return (
    <main id={ElementIds.MAIN_CONTENT} className={HomeClasses.root()}>
      <AppHeader
        actions={
          <>
            <LanguageSwitcher />

            <SettingsButton />
          </>
        }
      />

      <div className={HomeClasses.center()}>
        <div className={HomeClasses.brand()}>
          <AppLogo />

          <h1 className={HomeClasses.title()}>{t('app.title')}</h1>
        </div>

        <Menu hasGame={hasGame} />
      </div>
    </main>
  );
};
