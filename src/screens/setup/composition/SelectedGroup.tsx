import React from 'react';

import { GroupCard } from '@/components/group-card';
import { Button } from '@/components/ui/button';
import { type IGroup } from '@/game';
import { GroupLabel } from '@/helpers/group-label';
import { useGameStore } from '@/stores';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface IProps {
  group: IGroup;
}

/** The group this table plays as, with a way to play without it. */
export const SelectedGroup: React.FC<IProps> = ({ group }) => {
  const { t } = useTranslation();
  const selectGroup = useGameStore((state) => {
    return state.selectGroup;
  });

  const handleDeselect = () => {
    selectGroup({ groupId: null });
  };

  return (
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
          onClick={handleDeselect}
        >
          <X aria-hidden="true" />
        </Button>
      }
    />
  );
};
