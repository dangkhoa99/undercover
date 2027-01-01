import React from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { type IWordEntry } from '@/game';
import { Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { WordsClasses } from '../common/classes';

interface IProps {
  words: IWordEntry[];
  onRemove: (opts: { id: string }) => void;
}

export const WordList: React.FC<IProps> = ({ words, onRemove }) => {
  const { t } = useTranslation();

  if (words.length === 0) {
    return <p className={WordsClasses.empty()}>{t('words.custom.empty')}</p>;
  }

  return (
    <Card>
      <CardContent>
        <ul className="flex flex-col gap-1">
          {words.map((word) => {
            return (
              <li key={word.id} className={WordsClasses.pair()}>
                <span className="min-w-0 truncate">
                  {word.a} · {word.b}
                </span>

                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label={t('words.custom.delete')}
                  onClick={() => {
                    onRemove({ id: word.id });
                  }}
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
};
