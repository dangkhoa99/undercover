import React from 'react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TimerSettings } from '@/constants';
import { useSettingsStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { SettingRow } from './SettingRow';

export const TimerSetting: React.FC = () => {
  const { t } = useTranslation();
  const seconds = useSettingsStore((state) => {
    return state.describeSeconds;
  });
  const setSeconds = useSettingsStore((state) => {
    return state.setDescribeSeconds;
  });

  const labels = Object.fromEntries(
    TimerSettings.OPTIONS.map((option) => {
      const label =
        option === 0 ? t('settings.timer.off') : t('settings.timer.seconds', { count: option });

      return [String(option), label];
    }),
  );

  const handleChange = (value: string | null) => {
    setSeconds({ seconds: Number(value) });
  };

  return (
    <SettingRow label={t('settings.timer.label')}>
      <Select items={labels} value={String(seconds)} onValueChange={handleChange}>
        <SelectTrigger aria-label={t('settings.timer.label')}>
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          {TimerSettings.OPTIONS.map((option) => {
            return (
              <SelectItem key={option} value={String(option)}>
                {labels[String(option)]}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </SettingRow>
  );
};
