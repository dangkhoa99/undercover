import React from 'react';

import { IconButton } from '@/components/icon-button';
import { ScreenFrame } from '@/components/screen-frame';
import { SettingsButton } from '@/components/settings-button';
import { AppRoutes } from '@/constants';
import { useGo } from '@/hooks';
import { useGameStore } from '@/stores';
import { Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CustomWordsButton } from './composition/CustomWordsButton';
import { PlayerCount } from './composition/PlayerCount';
import { RoleSettings } from './composition/RoleSettings';
import { SelectedGroup } from './composition/SelectedGroup';
import { StartBar } from './composition/StartBar';

export const SetupScreen: React.FC = () => {
  const { t } = useTranslation();
  const go = useGo();
  const group = useGameStore((state) => {
    return state.groups.find((other) => {
      return other.id === state.groupId;
    });
  });

  const handleBack = () => {
    go({ to: AppRoutes.HOME });
  };

  const handleGroups = () => {
    go({ to: AppRoutes.GROUPS });
  };

  return (
    <ScreenFrame
      onBack={handleBack}
      actions={
        <>
          <IconButton aria-label={t('groups.button')} onClick={handleGroups}>
            <Users aria-hidden="true" />
          </IconButton>

          <SettingsButton />
        </>
      }
      footer={<StartBar />}
    >
      {group ? <SelectedGroup group={group} /> : null}

      <PlayerCount />

      <RoleSettings />

      <CustomWordsButton />
    </ScreenFrame>
  );
};
