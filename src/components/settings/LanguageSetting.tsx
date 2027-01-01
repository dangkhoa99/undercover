import React from 'react';

import { LanguageSwitcher } from '@/components/language-switcher';
import { SettingRow } from '@/components/settings/SettingRow';
import { useTranslation } from 'react-i18next';

export const LanguageSetting: React.FC = () => {
  const { t } = useTranslation();

  return (
    <SettingRow label={t('language.label')}>
      <LanguageSwitcher />
    </SettingRow>
  );
};
