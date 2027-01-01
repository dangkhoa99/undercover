import React from 'react';

import { ElementIds } from '@/constants';
import { useTranslation } from 'react-i18next';
import { SkipLinkClasses } from '../common/classes';

/** First focusable element: hidden until focused, then jumps past the header to `<main>`. */
export const Root: React.FC = () => {
  const { t } = useTranslation();

  return (
    <a href={`#${ElementIds.MAIN_CONTENT}`} className={SkipLinkClasses.root()}>
      {t('a11y.skipToContent')}
    </a>
  );
};
