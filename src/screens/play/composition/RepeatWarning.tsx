import React from 'react';

import { TriangleAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';

/** Alert shown when the new word pair repeats a recent one. */
export const RepeatWarning: React.FC = () => {
  const { t } = useTranslation();

  return (
    <p role="alert" className={PlayClasses.repeatWarning()}>
      <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />

      {t('play.cards.wordRepeated')}
    </p>
  );
};
