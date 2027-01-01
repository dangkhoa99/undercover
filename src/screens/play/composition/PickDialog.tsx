import React, { useRef } from 'react';

import { NameInput } from '@/components/name-input';
import { PlayerDialog } from '@/components/player-dialog';
import { Button } from '@/components/ui/button';
import { type TNameProblem } from '@/constants';
import { type IPlayer } from '@/game';
import { useArmInputGuard } from '@/hooks';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';
import { PickSteps } from '../common/constants';
import { type IPicked } from '../common/types';

interface IProps {
  picked: IPicked | null;
  player: IPlayer | null;
  seat: number;
  nameError: TNameProblem | null;
  onChange: (picked: IPicked) => void;
  onDismiss: () => void;
  onConfirm: () => void;
}

/** Two-step dialog: enter a name, then see the secret word. */
export const PickDialog: React.FC<IProps> = (props) => {
  const { picked, player, nameError, onChange } = props;
  const { t } = useTranslation();
  const nameRef = useRef<HTMLInputElement>(null);

  // The word takes the place of the name field in the same dialog.
  useArmInputGuard(picked?.step);

  const isNameStep = picked?.step === PickSteps.NAME;
  const wordHint = player?.word ? t('play.cards.yourWord') : t('play.cards.noWord');

  const handleNameChange = (name: string) => {
    if (picked) {
      onChange({ ...picked, name });
    }
  };

  const handleSubmitName = () => {
    if (!picked || nameError) {
      return;
    }

    onChange({ ...picked, step: PickSteps.WORD });
  };

  return (
    <PlayerDialog
      open={picked !== null}
      onDismiss={props.onDismiss}
      initialFocus={nameRef}
      name={picked?.name.trim() ?? ''}
      seat={props.seat}
      title={isNameStep ? t('play.cards.enterName') : picked?.name.trim()}
      description={isNameStep ? t('play.cards.nameHint') : wordHint}
      body={
        isNameStep ? (
          <NameInput
            inputRef={nameRef}
            value={picked?.name ?? ''}
            error={nameError}
            onChange={handleNameChange}
            onSubmit={handleSubmitName}
          />
        ) : (
          <p className={PlayClasses.word()}>{player?.word ?? t('play.cards.youAreMrWhite')}</p>
        )
      }
      actions={
        isNameStep ? (
          <Button
            size="lg"
            className="h-11"
            disabled={nameError !== null}
            onClick={handleSubmitName}
          >
            {t('play.cards.getWord')}
          </Button>
        ) : (
          <Button size="lg" className="h-11" onClick={props.onConfirm}>
            OK
          </Button>
        )
      }
    />
  );
};
