import React, { useRef } from 'react';

import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  type Modifier,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { MemberRow } from './MemberRow';

interface IProps {
  members: string[];
  onReorder: (members: string[]) => void;
  onRemove: (member: string) => void;
}

/** Drag-sortable member list; drags are clamped to the list's vertical bounds. */
export const MemberList: React.FC<IProps> = ({ members, onReorder, onRemove }) => {
  const { t } = useTranslation();
  const listRef = useRef<HTMLUListElement>(null);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const keepInList: Modifier = ({ transform, draggingNodeRect }) => {
    const list = listRef.current?.getBoundingClientRect();

    if (!list || !draggingNodeRect) {
      return transform;
    }

    const min = list.top - draggingNodeRect.top;
    const max = list.bottom - draggingNodeRect.bottom;

    return { ...transform, y: Math.min(Math.max(transform.y, min), max) };
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) {
      return;
    }

    const from = members.indexOf(String(active.id));
    const to = members.indexOf(String(over.id));
    onReorder(arrayMove(members, from, to));
  };

  return (
    <DndContext
      sensors={sensors}
      accessibility={{
        screenReaderInstructions: { draggable: t('groups.dragInstructions') },
      }}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis, keepInList]}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={members} strategy={verticalListSortingStrategy}>
        <ul ref={listRef} className="flex flex-col">
          <AnimatePresence initial={false}>
            {members.map((member, index) => {
              return <MemberRow key={member} member={member} index={index} onRemove={onRemove} />;
            })}
          </AnimatePresence>
        </ul>
      </SortableContext>
    </DndContext>
  );
};
