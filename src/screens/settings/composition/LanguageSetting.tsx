import React from 'react';

import { LanguageSwitcher } from '@/components/language-switcher';
import { useTranslation } from 'react-i18next';
import { SettingRow } from './SettingRow';

export const LanguageSetting: React.FC = () => {
  const { t } = useTranslation();

  return (
    <SettingRow label={t('language.label')}>
      <LanguageSwitcher />
    </SettingRow>
  );
};
