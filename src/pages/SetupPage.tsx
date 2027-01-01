import React from 'react';

import { GroupCard } from '@/components/group-card';
import { IconButton } from '@/components/icon-button';
import { ScreenFrame } from '@/components/screen-frame';
import { SettingsButton } from '@/components/settings-button';
import { CustomWordsButton } from '@/components/setup/CustomWordsButton';
import { RoleSettings } from '@/components/setup/RoleSettings';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { AppRoutes, PlayerLimits, RoleSetupProblemKeys } from '@/constants';
import { RoleSetup } from '@/game';
import { GroupLabel } from '@/helpers/group-label';
import { useLanguage } from '@/hooks';
import { useGameStore } from '@/stores';
import { Users, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export const SetupPage: React.FC = () => {
  const { t } = useTranslation();
  const language = useLanguage();
  const navigate = useNavigate();

  const count = useGameStore((s) => s.playerCount);
  const storedRoles = useGameStore((s) => s.roleConfig);
  const setPlayerCount = useGameStore((s) => s.setPlayerCount);
  const startGame = useGameStore((s) => s.startGame);
  const group = useGameStore((s) => s.groups.find((g) => g.id === s.groupId));
  const selectGroup = useGameStore((s) => s.selectGroup);

  const error = RoleSetup.getProblem({
    playerCount: count,
    roleConfig: storedRoles ?? RoleSetup.getSuggested({ playerCount: count }),
  });

  const start = () => {
    startGame({ language });
    void navigate(AppRoutes.PLAY);
  };

  return (
    <ScreenFrame
      onBack={() => void navigate(AppRoutes.HOME)}
      actions={
        <>
          <IconButton
            aria-label={t('groups.button')}
            onClick={() => void navigate(AppRoutes.GROUPS)}
          >
            <Users aria-hidden="true" />
          </IconButton>

          <SettingsButton />
        </>
      }
      footer={
        <div className="flex flex-col gap-2">
          {error && (
            <p role="alert" className="text-center text-sm text-destructive">
              {t(RoleSetupProblemKeys.MESSAGE[error])}
            </p>
          )}

          <Button size="lg" className="h-12 text-base" disabled={error !== null} onClick={start}>
            {t('setup.start')}
          </Button>
        </div>
      }
    >
      {group && (
        <GroupCard
          scroll
          group={group}
          label={GroupLabel.get({ group, t })}
          subtitle={t('groups.players', { count: group.members.length })}
          headerAction={
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label={t('groups.deselect')}
              onClick={() => selectGroup({ groupId: null })}
            >
              <X aria-hidden="true" />
            </Button>
          }
        />
      )}

      <section className="flex flex-col gap-4 pt-4">
        <h1 className="text-center text-3xl font-extrabold">{t('setup.players', { count })}</h1>

        <Slider
          aria-label={t('setup.playersLabel')}
          min={PlayerLimits.MIN}
          max={PlayerLimits.MAX}
          step={1}
          value={[count]}
          onValueChange={(value) =>
            setPlayerCount({ playerCount: Array.isArray(value) ? value[0] : value })
          }
        />
      </section>

      <RoleSettings />

      <CustomWordsButton />
    </ScreenFrame>
  );
};
