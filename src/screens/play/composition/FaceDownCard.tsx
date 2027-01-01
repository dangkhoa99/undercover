import React from 'react';

import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';

interface IProps {
  /** Zero-based seat index; displayed as index + 1. */
  index: number;
  onPick: () => void;
}

/** A face-down card a player taps to take their seat. It is given nothing secret. */
export const FaceDownCard: React.FC<IProps> = ({ index, onPick }) => {
  const { t } = useTranslation();

  return (
    <Button
      variant="ghost"
      aria-label={t('play.cards.card', { n: index + 1 })}
      className={PlayClasses.card()}
      onClick={onPick}
    >
      <span aria-hidden className={PlayClasses.cardNumber()}>
        {index + 1}
      </span>

      <span aria-hidden className={PlayClasses.cardMark()}>
        ?
      </span>
    </Button>
  );
};
