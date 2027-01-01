import React from 'react';

import { IconButton } from '@/components/icon-button';
import { ChevronLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface IProps {
  onClick: () => void;
}

export const BackButton: React.FC<IProps> = ({ onClick }) => {
  const { t } = useTranslation();

  return (
    <IconButton aria-label={t('common.back')} onClick={onClick}>
      <ChevronLeft className="-ml-0.5 size-6" />
    </IconButton>
  );
};
