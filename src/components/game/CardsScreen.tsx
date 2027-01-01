import React, { useCallback, useState } from 'react';

import { CardGrid } from '@/components/game/CardGrid';
import { ChangeWordButton } from '@/components/game/ChangeWordButton';
import { PickDialog, type Picked, PickSteps } from '@/components/game/PickDialog';
import { PlayerDialog } from '@/components/game/PlayerDialog';
import { RepeatWarning } from '@/components/game/RepeatWarning';
import { Screen } from '@/components/game/Screen';
import { Button } from '@/components/ui/button';
import { ActionTypes } from '@/constants';
import { GroupRules, type IGameState, type IPlayer, NameRules } from '@/game';
import { useLanguage } from '@/hooks/useLanguage';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';

interface CardsScreenContentProps {
  game: IGameState;
}

const CardsScreenContent: React.FC<CardsScreenContentProps> = ({ game }) => {
  const { t } = useTranslation();
  const language = useLanguage();
  const dispatch = useGameStore((s) => s.dispatch);
  const pickQueue = useGameStore((s) => s.pickQueue);
  const isWordRepeated = useGameStore((s) => s.isWordRepeated);
  const startGame = useGameStore((s) => s.startGame);
  const [picked, setPicked] = useState<Picked | null>(null);
  const [announced, setAnnounced] = useState<string | null>(null);

  const taken = game.players.filter((p) => p.revealed).map((p) => p.name);
  const pickedIndex = game.players.findIndex((p) => p.id === picked?.playerId);
  const player = pickedIndex >= 0 ? game.players[pickedIndex] : null;
  const nameError = picked ? NameRules.getProblem({ name: picked.name, takenNames: taken }) : null;
  // Group games call members up in a random order, so nobody types a name.
  const nextName = GroupRules.getUnclaimedNames({ names: pickQueue, takenNames: taken })[0];
  const announcing = nextName !== undefined && announced !== nextName && picked === null;
  const nextSeat = game.players.findIndex((p) => !p.revealed);

  const handlePick = useCallback(
    (p: IPlayer) => {
      setPicked({
        playerId: p.id,
        step: nextName ? PickSteps.WORD : PickSteps.NAME,
        name: nextName ?? '',
      });
    },
    [nextName],
  );

  const confirm = () => {
    if (!picked) {
      return;
    }

    dispatch({
      action: { type: ActionTypes.CONFIRM_CARD, playerId: picked.playerId, name: picked.name },
    });
    setPicked(null);
  };

  const changeWord = () => {
    startGame({ language });
    setPicked(null);
    setAnnounced(null);
  };

  return (
    <Screen
      title={nextName ?? t('play.cards.player', { n: taken.length + 1 })}
      subtitle={t('play.cards.pick')}
      footer={
        <div className="flex flex-col gap-2">
          {isWordRepeated && taken.length === 0 && <RepeatWarning />}

          <ChangeWordButton onConfirm={changeWord} />
        </div>
      }
    >
      <CardGrid players={game.players} onPick={handlePick} />

      <PlayerDialog
        open={announcing}
        name={nextName ?? ''}
        seat={nextSeat}
        title={nextName}
        description={t('play.cards.pick')}
        actions={
          <Button size="lg" className="h-11" onClick={() => setAnnounced(nextName)}>
            OK
          </Button>
        }
      />

      <PickDialog
        picked={picked}
        player={player}
        seat={pickedIndex}
        nameError={nameError}
        onChange={setPicked}
        onDismiss={() => setPicked(null)}
        onConfirm={confirm}
      />
    </Screen>
  );
};

/**
 * Each player takes one face-down card, enters their name and sees their word.
 * Nothing is committed to the game until the word dialog is dismissed with OK.
 */
export const CardsScreen: React.FC = () => {
  const game = useGameStore((s) => s.game);

  if (!game) {
    return null;
  }

  return <CardsScreenContent game={game} />;
};
