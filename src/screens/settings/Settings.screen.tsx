import React from 'react';

import { ScreenFrame } from '@/components/screen-frame';
import { Card, CardContent } from '@/components/ui/card';
import { useBack } from '@/hooks';
import { useTranslation } from 'react-i18next';
import { ClearDataSection } from './composition/ClearDataSection';
import { LanguageSetting } from './composition/LanguageSetting';
import { SoundSetting } from './composition/SoundSetting';
import { ThemeSetting } from './composition/ThemeSetting';
import { TimerSetting } from './composition/TimerSetting';

export const SettingsScreen: React.FC = () => {
  const { t } = useTranslation();
  const back = useBack();

  return (
    <ScreenFrame onBack={back} title={t('settings.title')}>
      <Card>
        <CardContent className="flex flex-col gap-4">
          <LanguageSetting />

          <ThemeSetting />

          <TimerSetting />

          <SoundSetting />
        </CardContent>
      </Card>

      <ClearDataSection />
    </ScreenFrame>
  );
};
