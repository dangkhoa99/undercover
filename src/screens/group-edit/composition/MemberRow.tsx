import React from 'react';

import { Avatar } from '@/components/avatar';
import { Button } from '@/components/ui/button';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { GroupEditClasses } from '../common/classes';
import { MemberRowMotion } from '../common/constants';

interface IProps {
  member: string;
  /** Seat colour of the avatar; follows the member's current position. */
  index: number;
  onRemove: (member: string) => void;
}

/**
 * The drag handle is the only drag activator, so the rest of the row keeps scrolling on touch
 * screens. Motion animates entering and leaving; the sortable transform lives on an inner element
 * so the two never fight over `transform`.
 */
export const MemberRow: React.FC<IProps> = ({ member, index, onRemove }) => {
  const { t } = useTranslation();
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: member });

  const handleRemove = () => {
    onRemove(member);
  };

  return (
    <motion.li
      initial={MemberRowMotion.HIDDEN}
      animate={MemberRowMotion.SHOWN}
      exit={MemberRowMotion.HIDDEN}
      transition={MemberRowMotion.TRANSITION}
      className={GroupEditClasses.row({ isDragging })}
    >
      <div
        ref={setNodeRef}
        style={{ transform: CSS.Translate.toString(transform), transition }}
        className={GroupEditClasses.rowBody({ isDragging })}
      >
        <button
          type="button"
          ref={setActivatorNodeRef}
          aria-label={t('groups.drag', { name: member })}
          className={GroupEditClasses.handle({ isDragging })}
          {...attributes}
          {...listeners}
        >
          <GripVertical aria-hidden="true" className="size-5" />
        </button>

        <Avatar name={member} index={index} className="w-10 text-lg" />

        <span className="min-w-0 flex-1 truncate">{member}</span>

        <Button
          size="icon-sm"
          variant="ghost"
          aria-label={t('groups.remove', { name: member })}
          onClick={handleRemove}
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
    </motion.li>
  );
};
