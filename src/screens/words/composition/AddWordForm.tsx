import React, { useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { WordLimits } from '@/constants';
import { useTranslation } from 'react-i18next';

interface IProps {
  onAdd: (opts: { a: string; b: string }) => void;
}

/** Owns the typing state so keystrokes never re-render the screen or the word list. */
export const AddWordForm: React.FC<IProps> = ({ onAdd }) => {
  const { t } = useTranslation();
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const firstInput = useRef<HTMLInputElement>(null);

  const first = a.trim();
  const second = b.trim();
  const isSame = first !== '' && first.toLowerCase() === second.toLowerCase();
  const canAdd = first !== '' && second !== '' && !isSame;

  const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();

    if (!canAdd) {
      return;
    }

    onAdd({ a: first, b: second });
    setA('');
    setB('');
    firstInput.current?.focus();
  };

  return (
    <Card>
      <CardContent>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <Input
            ref={firstInput}
            name="wordA"
            autoComplete="off"
            spellCheck={false}
            className="h-12 text-lg"
            aria-label={t('words.custom.a')}
            placeholder={t('words.custom.a')}
            maxLength={WordLimits.MAX_LENGTH}
            value={a}
            onChange={(event) => {
              setA(event.target.value);
            }}
          />

          <Input
            name="wordB"
            autoComplete="off"
            spellCheck={false}
            className="h-12 text-lg"
            aria-label={t('words.custom.b')}
            placeholder={t('words.custom.b')}
            maxLength={WordLimits.MAX_LENGTH}
            value={b}
            onChange={(event) => {
              setB(event.target.value);
            }}
          />

          {isSame ? (
            <p role="alert" className="text-sm text-destructive">
              {t('words.custom.same')}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="h-11" disabled={!canAdd}>
            {t('words.custom.add')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
