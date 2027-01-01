import React from 'react';

import { ScreenFrame } from '@/components/screen-frame';
import { AppRoutes, RoleClasses, RoleKeys, Roles } from '@/constants';
import { useGo } from '@/hooks';
import { useTranslation } from 'react-i18next';
import { RuleLines } from './common/constants';
import { RuleList } from './composition/RuleList';
import { RuleSection } from './composition/RuleSection';

/** Static explanation of the game, in the current language. */
export const RulesScreen: React.FC = () => {
  const { t } = useTranslation();
  const go = useGo();

  const roles = Roles.values().map((role) => {
    return {
      key: RoleKeys.RULE[role],
      label: t(RoleKeys.NAME[role]),
      labelClass: RoleClasses.TEXT[role],
    };
  });

  const handleBack = () => {
    go({ to: AppRoutes.HOME });
  };

  return (
    <ScreenFrame onBack={handleBack} title={t('rules.title')}>
      <p className="text-center text-muted-foreground">{t('rules.intro')}</p>

      <RuleSection title={t('rules.roles.title')}>
        <RuleList items={roles} />
      </RuleSection>

      <RuleSection title={t('rules.round.title')}>
        <RuleList ordered items={RuleLines.ROUND} />
      </RuleSection>

      <RuleSection title={t('rules.win.title')}>
        <RuleList items={RuleLines.WIN} />
      </RuleSection>

      <RuleSection title={t('rules.score.title')}>
        <p className="text-sm text-muted-foreground">{t('rules.score.body')}</p>
      </RuleSection>

      <RuleSection title={t('rules.tips.title')}>
        <RuleList items={RuleLines.TIPS} />
      </RuleSection>
    </ScreenFrame>
  );
};
