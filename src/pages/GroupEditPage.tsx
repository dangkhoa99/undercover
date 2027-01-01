import React, { useCallback, useState } from 'react';

import { ConfirmDialog } from '@/components/confirm-dialog';
import { AddMemberDialog } from '@/components/groups/AddMemberDialog';
import { GroupColorPicker } from '@/components/groups/GroupColorPicker';
import { GroupNameField } from '@/components/groups/GroupNameField';
import { MemberList } from '@/components/groups/MemberList';
import { ScreenFrame } from '@/components/screen-frame';
import { Button } from '@/components/ui/button';
import { AppRoutes, GroupColorClasses } from '@/constants';
import { GroupRules, type IGroup } from '@/game';
import { cn } from '@/helpers/class-name';
import { GroupLabel } from '@/helpers/group-label';
import { useUnloadWarning } from '@/hooks';
import { IdGenerator, useGameStore } from '@/stores';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Navigate, useNavigate, useParams } from 'react-router-dom';

/** Edits a draft copy; nothing is stored until "Save changes". `/groups/new` starts an empty group. */
export const GroupEditPage: React.FC = () => {
  const { id } = useParams();
  const groups = useGameStore((s) => s.groups);

  // `/groups/new` matches the `/groups/:id` route.
  const [initial] = useState(() =>
    AppRoutes.buildGroupEditPath({ groupId: id ?? '' }) === AppRoutes.GROUP_NEW
      ? GroupRules.create({ id: IdGenerator.create(), groups, members: [] })
      : groups.find((g) => g.id === id),
  );

  if (!initial) {
    return <Navigate to={AppRoutes.GROUPS} replace />;
  }

  return <GroupEditor initial={initial} />;
};

// --------------------------------------------------

interface GroupEditorProps {
  initial: IGroup;
}

const GroupEditor: React.FC<GroupEditorProps> = ({ initial }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const saveGroup = useGameStore((s) => s.saveGroup);

  const [draft, setDraft] = useState(initial);
  const [name, setName] = useState(GroupLabel.get({ group: initial, t }));
  const [leaving, setLeaving] = useState(false);
  const [adding, setAdding] = useState(false);

  const dirty =
    name.trim() !== GroupLabel.get({ group: initial, t }) ||
    draft.color !== initial.color ||
    draft.members.join('\n') !== initial.members.join('\n');

  useUnloadWarning({ isActive: dirty });

  const reorder = useCallback((members: string[]) => {
    setDraft((d) => ({ ...d, members }));
  }, []);

  const remove = useCallback((member: string) => {
    setDraft((d) => GroupRules.removeMember({ group: d, name: member }));
  }, []);

  const save = () => {
    saveGroup({ group: { ...draft, name: name.trim() || null } });
    void navigate(AppRoutes.GROUPS, { replace: true });
  };

  const back = () => {
    if (dirty) {
      setLeaving(true);
      return;
    }

    void navigate(-1);
  };

  return (
    <ScreenFrame
      onBack={back}
      title={t('groups.edit')}
      header={
        <div className="flex flex-col gap-4">
          <GroupNameField value={name} onChange={setName} />

          <GroupColorPicker
            value={draft.color}
            onChange={(color) => setDraft({ ...draft, color })}
          />
        </div>
      }
      footer={
        <Button size="lg" className="h-12 w-full text-base" disabled={!dirty} onClick={save}>
          {t('groups.save')}
        </Button>
      }
    >
      <section className="overflow-hidden rounded-2xl glass">
        <p
          className={cn(
            'px-4 py-3 text-center',
            'font-semibold text-on-group',
            GroupColorClasses.BACKGROUND[draft.color],
          )}
        >
          {t('groups.editHint')}
        </p>

        <MemberList members={draft.members} onReorder={reorder} onRemove={remove} />

        <Button
          variant="ghost"
          size="lg"
          className="h-12 w-full rounded-none border-t"
          onClick={() => setAdding(true)}
        >
          <Plus aria-hidden="true" data-icon="inline-start" />
          {t('groups.addPlayer')}
        </Button>
      </section>

      <AddMemberDialog
        open={adding}
        members={draft.members}
        onAdd={(member) => setDraft(GroupRules.addMember({ group: draft, name: member }))}
        onClose={() => setAdding(false)}
      />

      <ConfirmDialog
        open={leaving}
        onCancel={() => setLeaving(false)}
        onConfirm={() => void navigate(-1)}
        title={t('groups.discardTitle')}
        description={t('groups.discardWarning')}
        confirmLabel={t('groups.discard')}
      />
    </ScreenFrame>
  );
};
