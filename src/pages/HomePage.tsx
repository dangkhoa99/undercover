import React from 'react';

import { AppHeader } from '@/components/app-header';
import { AppLogo } from '@/components/AppLogo';
import { LanguageSwitcher } from '@/components/language-switcher';
import { SettingsButton } from '@/components/settings-button';
import { buttonVariants } from '@/components/ui/button';
import { AppRoutes, ElementIds, Phases } from '@/constants';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const { t } = useTranslation();

  const hasGame = useGameStore((s) => s.game !== null && s.game.phase !== Phases.FINISHED);

  return (
    <main
      id={ElementIds.MAIN_CONTENT}
      className="mx-auto flex min-h-dvh max-w-md flex-col px-5 pt-3 pb-6"
    >
      <AppHeader
        actions={
          <>
            <LanguageSwitcher />

            <SettingsButton />
          </>
        }
      />

      <div className="flex flex-1 flex-col items-center justify-center gap-10 text-center">
        <div className="flex flex-col items-center gap-5">
          <AppLogo />

          <h1 className="text-5xl font-extrabold tracking-tight">{t('app.title')}</h1>
        </div>

        <nav className="flex w-full flex-col gap-3">
          {hasGame && (
            <Link
              to={AppRoutes.PLAY}
              className={buttonVariants({ size: 'lg', className: 'h-12 text-base' })}
            >
              {t('home.resume')}
            </Link>
          )}

          <Link
            to={AppRoutes.SETUP}
            className={buttonVariants({
              size: 'lg',
              variant: hasGame ? 'outline' : 'default',
              className: 'h-12 text-base',
            })}
          >
            {t('home.play')}
          </Link>

          <Link
            to={AppRoutes.RULES}
            className={buttonVariants({
              size: 'lg',
              variant: 'ghost',
              className: 'h-12 text-base',
            })}
          >
            {t('home.rules')}
          </Link>
        </nav>
      </div>
    </main>
  );
};
