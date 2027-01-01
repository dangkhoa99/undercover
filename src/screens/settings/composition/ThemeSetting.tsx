import React from 'react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Themes, type TTheme } from '@/constants';
import { useSettingsStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { SettingRow } from './SettingRow';

export const ThemeSetting: React.FC = () => {
  const { t } = useTranslation();
  const theme = useSettingsStore((state) => {
    return state.theme;
  });
  const setTheme = useSettingsStore((state) => {
    return state.setTheme;
  });

  const labels: Record<TTheme, string> = {
    [Themes.DARK]: t('settings.theme.dark'),
    [Themes.LIGHT]: t('settings.theme.light'),
  };

  const handleChange = (value: string | null) => {
    if (Themes.isValid(value)) {
      setTheme({ theme: value });
    }
  };

  return (
    <SettingRow label={t('settings.theme.label')}>
      <Select items={labels} value={theme} onValueChange={handleChange}>
        <SelectTrigger aria-label={t('settings.theme.label')}>
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          {Themes.values().map((value) => {
            return (
              <SelectItem key={value} value={value}>
                {labels[value]}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </SettingRow>
  );
};
