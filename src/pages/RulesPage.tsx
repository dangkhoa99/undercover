import React from 'react';

import { RuleList } from '@/components/rules/RuleList';
import { RuleSection } from '@/components/rules/RuleSection';
import { ScreenFrame } from '@/components/screen-frame';
import { AppRoutes, RoleClasses, RoleKeys, Roles, TeamKeys, Teams } from '@/constants';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

class RuleKeys {
  static readonly ROUND = ['rules.round.1', 'rules.round.2', 'rules.round.3', 'rules.round.4'];
  static readonly TIPS = ['rules.tips.1', 'rules.tips.2', 'rules.tips.3'];
}

const ROUND_STEPS = RuleKeys.ROUND.map((key) => ({ key }));
const WIN_RULES = Teams.values().map((team) => ({ key: TeamKeys.WIN_RULE[team] }));
const TIPS = RuleKeys.TIPS.map((key) => ({ key }));

/** Static explanation of the game, in the current language. */
export const RulesPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const roles = Roles.values().map((role) => ({
    key: RoleKeys.RULE[role],
    label: t(RoleKeys.NAME[role]),
    labelClass: RoleClasses.TEXT[role],
  }));

  return (
    <ScreenFrame onBack={() => void navigate(AppRoutes.HOME)} title={t('rules.title')}>
      <p className="text-center text-muted-foreground">{t('rules.intro')}</p>

      <RuleSection title={t('rules.roles.title')}>
        <RuleList items={roles} />
      </RuleSection>

      <RuleSection title={t('rules.round.title')}>
        <RuleList ordered items={ROUND_STEPS} />
      </RuleSection>

      <RuleSection title={t('rules.win.title')}>
        <RuleList items={WIN_RULES} />
      </RuleSection>

      <RuleSection title={t('rules.score.title')}>
        <p className="text-sm text-muted-foreground">{t('rules.score.body')}</p>
      </RuleSection>

      <RuleSection title={t('rules.tips.title')}>
        <RuleList items={TIPS} />
      </RuleSection>
    </ScreenFrame>
  );
};
