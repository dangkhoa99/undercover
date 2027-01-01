import React from 'react';

import { Button } from '@/components/ui/button';
import { useSettingsStore } from '@/stores';
import { Volume2, VolumeX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SettingRow } from './SettingRow';

export const SoundSetting: React.FC = () => {
  const { t } = useTranslation();
  const sound = useSettingsStore((state) => {
    return state.sound;
  });
  const setSound = useSettingsStore((state) => {
    return state.setSound;
  });

  const handleToggle = () => {
    setSound({ isOn: !sound });
  };

  return (
    <SettingRow label={t('settings.sound')}>
      <Button
        variant="outline"
        size="lg"
        aria-pressed={sound}
        aria-label={t('settings.sound')}
        onClick={handleToggle}
      >
        {sound ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}

        {sound ? t('settings.on') : t('settings.off')}
      </Button>
    </SettingRow>
  );
};
