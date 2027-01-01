import React from 'react';

import { GlassButton } from '@/components/GlassButton';
import { AppRoutes } from '@/constants';
import { Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

/** Header shortcut to the settings page. */
export const SettingsButton: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <GlassButton aria-label={t('settings.open')} onClick={() => void navigate(AppRoutes.SETTINGS)}>
      <Settings />
    </GlassButton>
  );
};
