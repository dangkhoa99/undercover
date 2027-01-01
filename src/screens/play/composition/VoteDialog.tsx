import React from 'react';

import { PlayerDialog } from '@/components/player-dialog';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

interface IProps {
  open: boolean;
  name: string | undefined;
  seat: number;
  onCancel: () => void;
  onEliminate: () => void;
}

/** Confirms the player the table pointed at. */
export const VoteDialog: React.FC<IProps> = ({ open, name, seat, onCancel, onEliminate }) => {
  const { t } = useTranslation();

  return (
    <PlayerDialog
      open={open}
      onDismiss={onCancel}
      name={name ?? ''}
      seat={seat}
      title={t('play.vote.confirm', { name })}
      actions={
        <>
          <Button variant="outline" size="lg" className="h-11" onClick={onCancel}>
            {t('common.cancel')}
          </Button>

          <Button variant="destructive" size="lg" className="h-11" onClick={onEliminate}>
            {t('play.vote.eliminate')}
          </Button>
        </>
      }
    />
  );
};
