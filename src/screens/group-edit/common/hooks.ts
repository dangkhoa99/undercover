import { useState } from 'react';

import { type TGroupColor } from '@/constants';
import { GroupRules, type IGroup } from '@/game';
import { GroupLabel } from '@/helpers/group-label';
import { useUnloadWarning } from '@/hooks';
import { useTranslation } from 'react-i18next';

/** The copy being edited: nothing is stored until the screen saves it. */
export const useGroupDraft = (opts: { initial: IGroup }) => {
  const { initial } = opts;
  const { t } = useTranslation();
  const [draft, setDraft] = useState(initial);
  const [name, setName] = useState(GroupLabel.get({ group: initial, t }));

  const isRenamed = name.trim() !== GroupLabel.get({ group: initial, t });
  const isDirty =
    isRenamed ||
    draft.color !== initial.color ||
    draft.members.join('\n') !== initial.members.join('\n');

  useUnloadWarning({ isActive: isDirty });

  const setColor = (color: TGroupColor) => {
    setDraft((current) => {
      return { ...current, color };
    });
  };

  const reorderMembers = (members: string[]) => {
    setDraft((current) => {
      return { ...current, members };
    });
  };

  const addMember = (member: string) => {
    setDraft((current) => {
      return GroupRules.addMember({ group: current, name: member });
    });
  };

  const removeMember = (member: string) => {
    setDraft((current) => {
      return GroupRules.removeMember({ group: current, name: member });
    });
  };

  return {
    // An untouched default name is not stored: it keeps following the language.
    group: { ...draft, name: isRenamed ? name.trim() || null : initial.name },
    name,
    isDirty,
    setName,
    setColor,
    reorderMembers,
    addMember,
    removeMember,
  };
};
