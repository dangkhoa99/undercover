import React from 'react';

import { IconButton } from '@/components/icon-button';
import { AppRoutes } from '@/constants';
import { Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

/** Header shortcut to the settings page. */
export const Root: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleOpen = () => {
    Promise.resolve(navigate(AppRoutes.SETTINGS)).catch(reportError);
  };

  return (
    <IconButton aria-label={t('settings.open')} onClick={handleOpen}>
      <Settings />
    </IconButton>
  );
};
