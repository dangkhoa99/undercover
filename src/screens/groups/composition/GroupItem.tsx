import React from 'react';

import { GroupCard } from '@/components/group-card';
import { Button } from '@/components/ui/button';
import { AppRoutes } from '@/constants';
import { type IGroup } from '@/game';
import { GroupLabel } from '@/helpers/group-label';
import { useGo } from '@/hooks';
import { useGameStore } from '@/stores';
import { Pencil, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { GroupsClasses } from '../common/classes';
import { GroupItemMotion } from '../common/constants';

interface IProps {
  group: IGroup;
  /** Position in the list; staggers the entrance. */
  position: number;
  onDelete: (opts: { groupId: string }) => void;
}

export const GroupItem: React.FC<IProps> = ({ group, position, onDelete }) => {
  const { t, i18n } = useTranslation();
  const go = useGo();
  const selectGroup = useGameStore((state) => {
    return state.selectGroup;
  });
  const dateFormat = new Intl.DateTimeFormat(i18n.resolvedLanguage, { dateStyle: 'medium' });

  const handleEdit = () => {
    go({ to: AppRoutes.buildGroupEditPath({ groupId: group.id }) });
  };

  const handleChoose = () => {
    selectGroup({ groupId: group.id });
    go({ to: AppRoutes.SETUP });
  };

  const handleDelete = () => {
    onDelete({ groupId: group.id });
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: GroupItemMotion.OFFSET_Y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: position * GroupItemMotion.STAGGER,
        ...GroupItemMotion.TRANSITION,
      }}
    >
      <GroupCard
        group={group}
        label={GroupLabel.get({ group, t })}
        subtitle={
          group.lastPlayed === null
            ? t('groups.neverPlayed')
            : t('groups.lastPlayed', { date: dateFormat.format(group.lastPlayed) })
        }
        headerAction={
          <Button size="icon-sm" variant="ghost" aria-label={t('groups.edit')} onClick={handleEdit}>
            <Pencil aria-hidden="true" />
          </Button>
        }
      >
        <div className={GroupsClasses.itemActions()}>
          <span aria-hidden="true" className="size-9" />

          <Button
            variant="outline"
            size="lg"
            className={GroupsClasses.choose()}
            onClick={handleChoose}
          >
            {t('groups.choose')}
          </Button>

          <Button
            size="icon-lg"
            variant="ghost"
            aria-label={t('groups.delete')}
            onClick={handleDelete}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
      </GroupCard>
    </motion.li>
  );
};
