import React, { useState } from 'react';

import { NameInput } from '@/components/name-input';
import { PlayerDialog } from '@/components/player-dialog';
import { Button } from '@/components/ui/button';
import { NameRules } from '@/game';
import { useTranslation } from 'react-i18next';

interface IProps {
  open: boolean;
  members: string[];
  onAdd: (name: string) => void;
  onClose: () => void;
}

export const AddMemberDialog: React.FC<IProps> = ({ open, members, onAdd, onClose }) => {
  const { t } = useTranslation();
  const [newMember, setNewMember] = useState('');

  const problem = NameRules.getProblem({ name: newMember, takenNames: members });

  const handleClose = () => {
    onClose();
    setNewMember('');
  };

  const handleAdd = () => {
    if (problem) {
      return;
    }

    onAdd(newMember);
    handleClose();
  };

  return (
    <PlayerDialog
      open={open}
      onDismiss={handleClose}
      name={newMember.trim()}
      seat={members.length}
      title={t('groups.newPlayer')}
      description={t('groups.newPlayerHint')}
      body={
        <NameInput value={newMember} error={problem} onChange={setNewMember} onSubmit={handleAdd} />
      }
      actions={
        <>
          <Button variant="outline" size="lg" className="h-11" onClick={handleClose}>
            {t('common.cancel')}
          </Button>

          <Button size="lg" className="h-11" disabled={problem !== null} onClick={handleAdd}>
            {t('groups.addPlayer')}
          </Button>
        </>
      }
    />
  );
};
