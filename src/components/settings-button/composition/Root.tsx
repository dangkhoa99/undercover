import React from 'react';

import { IconButton } from '@/components/icon-button';
import { AppRoutes } from '@/constants';
import { useGo } from '@/hooks';
import { Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/** Header shortcut to the settings screen. */
export const Root: React.FC = () => {
  const { t } = useTranslation();
  const go = useGo();

  const handleOpen = () => {
    go({ to: AppRoutes.SETTINGS });
  };

  return (
    <IconButton aria-label={t('settings.open')} onClick={handleOpen}>
      <Settings />
    </IconButton>
  );
};
