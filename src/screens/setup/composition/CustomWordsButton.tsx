import React from 'react';

import { Button } from '@/components/ui/button';
import { AppRoutes } from '@/constants';
import { useGo, useLanguage } from '@/hooks';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';

export const CustomWordsButton: React.FC = () => {
  const { t } = useTranslation();
  const language = useLanguage();
  const go = useGo();
  const count = useGameStore((state) => {
    return state.customWords[language].length;
  });

  const handleOpen = () => {
    go({ to: AppRoutes.WORDS });
  };

  return (
    <Button variant="outline" size="lg" className="h-12 justify-between px-5" onClick={handleOpen}>
      {t('words.custom.button')}

      <span className="text-muted-foreground">{t('words.count', { count })}</span>
    </Button>
  );
};
