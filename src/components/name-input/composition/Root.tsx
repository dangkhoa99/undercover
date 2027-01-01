import React from 'react';

import { Input } from '@/components/ui/input';
import { NameLimits, NameProblems, type TNameProblem } from '@/constants';
import { useTranslation } from 'react-i18next';
import { NameInputClasses } from '../common/classes';

interface IProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  /** Shown under the field; the empty-name error stays silent (the submit button is disabled). */
  error: TNameProblem | null;
  /** Lets the surrounding dialog focus the field when it opens. */
  inputRef?: React.Ref<HTMLInputElement>;
}

/** Body of every "enter a player name" dialog; the error line has a fixed height. */
export const Root: React.FC<IProps> = ({ value, onChange, onSubmit, error, inputRef }) => {
  const { t } = useTranslation();

  return (
    <>
      <Input
        ref={inputRef}
        name="playerName"
        aria-label={t('play.cards.enterName')}
        value={value}
        maxLength={NameLimits.PLAYER}
        placeholder={t('play.cards.namePlaceholder')}
        onChange={(event) => {
          onChange(event.target.value);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            onSubmit();
          }
        }}
        className={NameInputClasses.input()}
      />

      <p role="alert" className={NameInputClasses.error()}>
        {error === NameProblems.DUPLICATE ? t('play.cards.duplicateName') : null}
      </p>
    </>
  );
};
