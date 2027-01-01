import React from 'react';

import { buttonVariants } from '@/components/ui/button';
import { AppRoutes } from '@/constants';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HomeClasses } from '../common/classes';

interface IProps {
  /** A game is waiting: resuming it becomes the main action. */
  hasGame: boolean;
}

export const Menu: React.FC<IProps> = ({ hasGame }) => {
  const { t } = useTranslation();

  return (
    <nav className={HomeClasses.menu()}>
      {hasGame ? (
        <Link
          to={AppRoutes.PLAY}
          className={buttonVariants({ size: 'lg', className: 'h-12 text-base' })}
        >
          {t('home.resume')}
        </Link>
      ) : null}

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
        className={buttonVariants({ size: 'lg', variant: 'ghost', className: 'h-12 text-base' })}
      >
        {t('home.rules')}
      </Link>
    </nav>
  );
};
