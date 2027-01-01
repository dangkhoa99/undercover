import React, { useRef } from 'react';

import { NameInput } from '@/components/game/NameInput';
import { PlayerDialog } from '@/components/game/PlayerDialog';
import { Button } from '@/components/ui/button';
import { type TNameProblem } from '@/constants';
import { type IPlayer } from '@/game';
import { cn } from '@/helpers/class-name';
import { useTranslation } from 'react-i18next';

export class PickSteps {
  static readonly NAME = 'NAME';
  static readonly WORD = 'WORD';
}

export interface Picked {
  playerId: string;
  step: typeof PickSteps.NAME | typeof PickSteps.WORD;
  name: string;
}

interface PickDialogProps {
  picked: Picked | null;
  player: IPlayer | null;
  seat: number;
  nameError: TNameProblem | null;
  onChange: (picked: Picked) => void;
  onDismiss: () => void;
  onConfirm: () => void;
}

/** Two-step dialog: enter a name, then see the secret word. */
export const PickDialog: React.FC<PickDialogProps> = ({
  picked,
  player,
  seat,
  nameError,
  onChange,
  onDismiss,
  onConfirm,
}) => {
  const { t } = useTranslation();
  const nameRef = useRef<HTMLInputElement>(null);

  const isNameStep = picked?.step === PickSteps.NAME;

  const submitName = () => {
    if (!picked || nameError) {
      return;
    }

    onChange({ ...picked, step: PickSteps.WORD });
  };

  const description = (() => {
    if (isNameStep) {
      return t('play.cards.nameHint');
    }

    return player?.word ? t('play.cards.yourWord') : t('play.cards.noWord');
  })();

  return (
    <PlayerDialog
      open={picked !== null}
      onDismiss={onDismiss}
      initialFocus={nameRef}
      name={picked?.name.trim() ?? ''}
      seat={seat}
      title={isNameStep ? t('play.cards.enterName') : picked?.name.trim()}
      description={description}
      body={
        isNameStep ? (
          <NameInput
            inputRef={nameRef}
            value={picked?.name ?? ''}
            error={nameError}
            onChange={(name) => picked && onChange({ ...picked, name })}
            onSubmit={submitName}
          />
        ) : (
          <p
            className={cn('rounded-2xl bg-subtle px-4 py-5', 'text-3xl font-extrabold break-words')}
          >
            {player?.word ?? t('play.cards.youAreMrWhite')}
          </p>
        )
      }
      actions={
        isNameStep ? (
          <Button size="lg" className="h-11" disabled={nameError !== null} onClick={submitName}>
            {t('play.cards.getWord')}
          </Button>
        ) : (
          <Button size="lg" className="h-11" onClick={onConfirm}>
            OK
          </Button>
        )
      }
    />
  );
};
