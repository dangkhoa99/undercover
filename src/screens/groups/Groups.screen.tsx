import React, { useState } from 'react';

import { ConfirmDialog } from '@/components/confirm-dialog';
import { IconButton } from '@/components/icon-button';
import { ScreenFrame } from '@/components/screen-frame';
import { AppRoutes } from '@/constants';
import { GroupLabel } from '@/helpers/group-label';
import { useBack, useGo } from '@/hooks';
import { useGameStore } from '@/stores';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GroupsClasses } from './common/classes';
import { GroupItem } from './composition/GroupItem';

export const GroupsScreen: React.FC = () => {
  const { t } = useTranslation();
  const go = useGo();
  const back = useBack();
  const groups = useGameStore((state) => {
    return state.groups;
  });
  const deleteGroup = useGameStore((state) => {
    return state.deleteGroup;
  });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const doomed = groups.find((group) => {
    return group.id === deleteId;
  });
  const latestFirst = [...groups].sort((a, b) => {
    return (b.lastPlayed ?? 0) - (a.lastPlayed ?? 0);
  });

  const handleCreate = () => {
    go({ to: AppRoutes.GROUP_NEW });
  };

  const handleAskDelete = (opts: { groupId: string }) => {
    setDeleteId(opts.groupId);
  };

  const handleCancel = () => {
    setDeleteId(null);
  };

  const handleDelete = () => {
    if (doomed) {
      deleteGroup({ groupId: doomed.id });
    }

    setDeleteId(null);
  };

  return (
    <ScreenFrame
      onBack={back}
      title={t('groups.title')}
      actions={
        <IconButton aria-label={t('groups.create')} onClick={handleCreate}>
          <Plus aria-hidden="true" />
        </IconButton>
      }
    >
      <p className={GroupsClasses.hint()}>
        {groups.length > 0 ? t('groups.hint') : t('groups.empty')}
      </p>

      <ConfirmDialog
        open={doomed !== undefined}
        onCancel={handleCancel}
        onConfirm={handleDelete}
        title={
          doomed ? t('groups.confirmDelete', { name: GroupLabel.get({ group: doomed, t }) }) : null
        }
        confirmLabel={t('groups.delete')}
      />

      <ul className="flex flex-col gap-4">
        {latestFirst.map((group, position) => {
          return (
            <GroupItem
              key={group.id}
              group={group}
              position={position}
              onDelete={handleAskDelete}
            />
          );
        })}
      </ul>
    </ScreenFrame>
  );
};
