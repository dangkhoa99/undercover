import React, { useState } from 'react';

import { ConfirmDialog } from '@/components/confirm-dialog';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';

interface IProps {
  onConfirm: () => void;
}

/** Asks for confirmation before drawing a new word pair. */
export const ChangeWordButton: React.FC<IProps> = ({ onConfirm }) => {
  const { t } = useTranslation();
  const [isAsking, setAsking] = useState(false);

  const handleAsk = () => {
    setAsking(true);
  };

  const handleCancel = () => {
    setAsking(false);
  };

  const handleConfirm = () => {
    setAsking(false);
    onConfirm();
  };

  return (
    <>
      <Button
        size="lg"
        variant="outline"
        className={PlayClasses.footerButton()}
        onClick={handleAsk}
      >
        <RefreshCw aria-hidden data-icon="inline-start" />
        {t('play.cards.changeWord')}
      </Button>

      <ConfirmDialog
        open={isAsking}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
        title={t('play.cards.changeWordTitle')}
        description={t('play.cards.changeWordWarning')}
        confirmLabel={t('play.cards.changeWordConfirm')}
      />
    </>
  );
};
