import React, { useState } from 'react';

import { ConfirmDialog } from '@/components/confirm-dialog';
import { ScreenFrame } from '@/components/screen-frame';
import { Button } from '@/components/ui/button';
import { AppRoutes } from '@/constants';
import { type IGroup } from '@/game';
import { useBack, useGo } from '@/hooks';
import { useGameStore } from '@/stores';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GroupEditClasses } from '../common/classes';
import { useGroupDraft } from '../common/hooks';
import { AddMemberDialog } from './AddMemberDialog';
import { ColorPicker } from './ColorPicker';
import { MemberList } from './MemberList';
import { NameField } from './NameField';

interface IProps {
  initial: IGroup;
}

export const Editor: React.FC<IProps> = ({ initial }) => {
  const { t } = useTranslation();
  const go = useGo();
  const back = useBack();
  const saveGroup = useGameStore((state) => {
    return state.saveGroup;
  });
  const draft = useGroupDraft({ initial });
  const [isLeaving, setLeaving] = useState(false);
  const [isAdding, setAdding] = useState(false);

  const handleSave = () => {
    saveGroup({ group: draft.group });
    go({ to: AppRoutes.GROUPS, options: { replace: true } });
  };

  const handleBack = () => {
    if (draft.isDirty) {
      setLeaving(true);

      return;
    }

    back();
  };

  return (
    <ScreenFrame
      onBack={handleBack}
      title={t('groups.edit')}
      header={
        <div className="flex flex-col gap-4">
          <NameField value={draft.name} onChange={draft.setName} />

          <ColorPicker value={draft.group.color} onChange={draft.setColor} />
        </div>
      }
      footer={
        <Button
          size="lg"
          className="h-12 w-full text-base"
          disabled={!draft.isDirty}
          onClick={handleSave}
        >
          {t('groups.save')}
        </Button>
      }
    >
      <section className={GroupEditClasses.members()}>
        <p className={GroupEditClasses.membersHint({ color: draft.group.color })}>
          {t('groups.editHint')}
        </p>

        <MemberList
          members={draft.group.members}
          onReorder={draft.reorderMembers}
          onRemove={draft.removeMember}
        />

        <Button
          variant="ghost"
          size="lg"
          className={GroupEditClasses.addMember()}
          onClick={() => {
            setAdding(true);
          }}
        >
          <Plus aria-hidden="true" data-icon="inline-start" />
          {t('groups.addPlayer')}
        </Button>
      </section>

      <AddMemberDialog
        open={isAdding}
        members={draft.group.members}
        onAdd={draft.addMember}
        onClose={() => {
          setAdding(false);
        }}
      />

      <ConfirmDialog
        open={isLeaving}
        onCancel={() => {
          setLeaving(false);
        }}
        onConfirm={back}
        title={t('groups.discardTitle')}
        description={t('groups.discardWarning')}
        confirmLabel={t('groups.discard')}
      />
    </ScreenFrame>
  );
};
