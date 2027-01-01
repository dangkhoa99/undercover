import React from 'react';

import { Button } from '@/components/ui/button';
import { AppRoutes } from '@/constants';
import { cn } from '@/helpers/class-name';
import { useLanguage } from '@/hooks/useLanguage';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

interface CustomWordsButtonProps {
  className?: string;
}

export const CustomWordsButton: React.FC<CustomWordsButtonProps> = ({ className }) => {
  const { t } = useTranslation();
  const language = useLanguage();
  const navigate = useNavigate();

  const customCount = useGameStore((s) => s.customWords[language].length);

  return (
    <Button
      variant="outline"
      size="lg"
      className={cn('h-12 justify-between px-5', className)}
      onClick={() => void navigate(AppRoutes.WORDS)}
    >
      {t('words.custom.button')}

      <span className="text-muted-foreground">{t('words.count', { count: customCount })}</span>
    </Button>
  );
};
