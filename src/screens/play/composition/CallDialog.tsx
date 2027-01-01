import React from 'react';

import { PlayerDialog } from '@/components/player-dialog';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

interface IProps {
  open: boolean;
  /** Group member whose turn it is to take a card. */
  name: string | undefined;
  seat: number;
  onClose: () => void;
}

export const CallDialog: React.FC<IProps> = ({ open, name, seat, onClose }) => {
  const { t } = useTranslation();

  return (
    <PlayerDialog
      open={open}
      name={name ?? ''}
      seat={seat}
      title={name}
      description={t('play.cards.pick')}
      actions={
        <Button size="lg" className="h-11" onClick={onClose}>
          OK
        </Button>
      }
    />
  );
};
