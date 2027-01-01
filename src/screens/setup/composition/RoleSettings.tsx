import React from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RoleClasses, RoleKeys, Roles } from '@/constants';
import { RoleSetup } from '@/game';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { SetupClasses } from '../common/classes';
import { Stepper } from './Stepper';

export const RoleSettings: React.FC = () => {
  const { t } = useTranslation();
  const count = useGameStore((state) => {
    return state.playerCount;
  });
  const storedRoles = useGameStore((state) => {
    return state.roleConfig;
  });
  const setRoleConfig = useGameStore((state) => {
    return state.setRoleConfig;
  });

  const roles = storedRoles ?? RoleSetup.getSuggested({ playerCount: count });
  const limits = RoleSetup.getLimits({ playerCount: count });
  // "+" is disabled once either the per-role cap or the shared infiltrator cap is reached.
  const maxUndercover = Math.min(limits.perRole, limits.infiltrators - roles.mrWhite);
  const maxMrWhite = Math.min(limits.perRole, limits.infiltrators - roles.undercover);
  const civilians = count - roles.undercover - roles.mrWhite;

  const handleUndercover = (undercover: number) => {
    setRoleConfig({ roleConfig: { ...roles, undercover } });
  };

  const handleMrWhite = (mrWhite: number) => {
    setRoleConfig({ roleConfig: { ...roles, mrWhite } });
  };

  const handleReset = () => {
    setRoleConfig({ roleConfig: null });
  };

  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-civilian">{t('setup.civilians')}</span>

          <span className={SetupClasses.civilians()}>{civilians}</span>
        </div>

        <Stepper
          label={t(RoleKeys.NAME[Roles.UNDERCOVER])}
          labelClass={RoleClasses.TEXT[Roles.UNDERCOVER]}
          value={roles.undercover}
          max={maxUndercover}
          onChange={handleUndercover}
        />

        <Stepper
          label={t(RoleKeys.NAME[Roles.MR_WHITE])}
          labelClass={RoleClasses.TEXT[Roles.MR_WHITE]}
          value={roles.mrWhite}
          max={maxMrWhite}
          onChange={handleMrWhite}
        />

        {storedRoles ? (
          <Button variant="ghost" size="sm" onClick={handleReset}>
            {t('setup.auto')}
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
};
