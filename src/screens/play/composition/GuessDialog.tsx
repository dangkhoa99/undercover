import React, { useRef, useState } from 'react';

import { PlayerDialog } from '@/components/player-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ActionTypes } from '@/constants';
import { type IGameState } from '@/game';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';

interface IProps {
  game: IGameState;
}

/** Mr. White's last chance: guess the Civilian word. */
export const GuessDialog: React.FC<IProps> = ({ game }) => {
  const { t } = useTranslation();
  const dispatch = useGameStore((state) => {
    return state.dispatch;
  });
  const [guess, setGuess] = useState('');
  const guessRef = useRef<HTMLInputElement>(null);

  const seat = game.players.findIndex((player) => {
    return player.id === game.pendingGuesser;
  });
  const guesser = game.players[seat];

  if (!guesser) {
    return null;
  }

  const isBlank = guess.trim() === '';

  const handleSubmit = () => {
    if (isBlank) {
      return;
    }

    dispatch({ action: { type: ActionTypes.SUBMIT_GUESS, guess } });
  };

  return (
    <PlayerDialog
      open
      initialFocus={guessRef}
      name={guesser.name}
      seat={seat}
      title={t('play.guess.title')}
      description={t('play.guess.hint', { name: guesser.name })}
      body={
        <Input
          ref={guessRef}
          name="guess"
          aria-label={t('play.guess.title')}
          value={guess}
          onChange={(event) => {
            setGuess(event.target.value);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              handleSubmit();
            }
          }}
          placeholder={t('play.guess.placeholder')}
          className={PlayClasses.guess()}
        />
      }
      actions={
        <Button size="lg" className="h-11" disabled={isBlank} onClick={handleSubmit}>
          {t('play.guess.submit')}
        </Button>
      }
    />
  );
};
