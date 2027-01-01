import React, { useCallback } from 'react';

import { ScreenFrame } from '@/components/screen-frame';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AddWordForm } from '@/components/words/AddWordForm';
import { AppRoutes } from '@/constants';
import { useLanguage } from '@/hooks';
import { useGameStore } from '@/stores';
import { Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

/** Full-page editor for the player-written word pairs of the current language. */
export const WordsPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const language = useLanguage();
  const words = useGameStore((s) => s.customWords[language]);
  const addCustomWord = useGameStore((s) => s.addCustomWord);
  const removeCustomWord = useGameStore((s) => s.removeCustomWord);

  const add = useCallback(
    (a: string, b: string) => addCustomWord({ language, a, b }),
    [addCustomWord, language],
  );

  return (
    <ScreenFrame onBack={() => void navigate(AppRoutes.SETUP)} title={t('words.custom.title')}>
      <p className="text-center text-muted-foreground">{t('words.custom.description')}</p>

      <AddWordForm onAdd={add} />

      {words.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground">{t('words.custom.empty')}</p>
      ) : (
        <Card>
          <CardContent>
            <ul className="flex flex-col gap-1">
              {words.map((w) => (
                <li key={w.id} className="flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate">
                    {w.a} · {w.b}
                  </span>

                  <Button
                    size="icon-sm"
                    variant="ghost"
                    aria-label={t('words.custom.delete')}
                    onClick={() => removeCustomWord({ language, id: w.id })}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </ScreenFrame>
  );
};
