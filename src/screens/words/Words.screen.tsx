import React from 'react';

import { ScreenFrame } from '@/components/screen-frame';
import { AppRoutes } from '@/constants';
import { useGo, useLanguage } from '@/hooks';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { WordsClasses } from './common/classes';
import { AddWordForm } from './composition/AddWordForm';
import { WordList } from './composition/WordList';

/** Editor of the player-written word pairs of the current language. */
export const WordsScreen: React.FC = () => {
  const { t } = useTranslation();
  const go = useGo();
  const language = useLanguage();
  const words = useGameStore((state) => {
    return state.customWords[language];
  });
  const addCustomWord = useGameStore((state) => {
    return state.addCustomWord;
  });
  const removeCustomWord = useGameStore((state) => {
    return state.removeCustomWord;
  });

  const handleBack = () => {
    go({ to: AppRoutes.SETUP });
  };

  const handleAdd = (opts: { a: string; b: string }) => {
    addCustomWord({ language, ...opts });
  };

  const handleRemove = (opts: { id: string }) => {
    removeCustomWord({ language, ...opts });
  };

  return (
    <ScreenFrame onBack={handleBack} title={t('words.custom.title')}>
      <p className={WordsClasses.hint()}>{t('words.custom.description')}</p>

      <AddWordForm onAdd={handleAdd} />

      <WordList words={words} onRemove={handleRemove} />
    </ScreenFrame>
  );
};
