import React from 'react';

import { Card, CardContent } from '@/components/ui/card';
import { RoleClasses, RoleKeys, Roles } from '@/constants';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';

interface IProps {
  undercover: number;
  mrWhite: number;
}

/** Infiltrators still in the game, known to the whole table. */
export const Remaining: React.FC<IProps> = ({ undercover, mrWhite }) => {
  const { t } = useTranslation();

  return (
    <Card size="sm">
      <CardContent className={PlayClasses.remaining()}>
        <p className="text-sm text-muted-foreground">{t('play.remaining')}</p>

        <p className={PlayClasses.remainingCounts()}>
          <span className={RoleClasses.TEXT[Roles.UNDERCOVER]}>
            {t(RoleKeys.NAME[Roles.UNDERCOVER])}: {undercover}
          </span>

          <span className={RoleClasses.TEXT[Roles.MR_WHITE]}>
            {t(RoleKeys.NAME[Roles.MR_WHITE])}: {mrWhite}
          </span>
        </p>
      </CardContent>
    </Card>
  );
};
