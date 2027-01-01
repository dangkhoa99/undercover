import React, { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ActionTypes } from '@/constants';
import { type IGameState, RoundRules } from '@/game';
import { useGameStore, useSettingsStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';
import { PhaseFrame } from './PhaseFrame';
import { PlayerCell } from './PlayerCell';
import { SpeakerBar } from './SpeakerBar';
import { TurnBadge } from './TurnBadge';

interface IProps {
  game: IGameState;
}

/** The grid stays in seat order all game; the badge shows each living player's speaking turn. */
export const Describe: React.FC<IProps> = ({ game }) => {
  const { t } = useTranslation();
  const dispatch = useGameStore((state) => {
    return state.dispatch;
  });
  const seconds = useSettingsStore((state) => {
    return state.describeSeconds;
  });
  const [current, setCurrent] = useState(0);

  const speakers = game.speakingOrder.flatMap((id) => {
    return game.players.filter((player) => {
      return player.id === id;
    });
  });
  const speaker = speakers[current];

  const handleNext = () => {
    setCurrent((turn) => {
      return turn + 1;
    });
  };

  const handleStartVote = () => {
    dispatch({ action: { type: ActionTypes.START_VOTE } });
  };

  return (
    <PhaseFrame
      game={game}
      title={t('play.describe.title')}
      subtitle={t('play.describe.rule')}
      footer={
        <Button size="lg" className={PlayClasses.footerButton()} onClick={handleStartVote}>
          {t('play.describe.goToVote')}
        </Button>
      }
    >
      {seconds > 0 && speaker ? (
        <SpeakerBar
          name={speaker.name}
          turn={current}
          seconds={seconds}
          isLast={current >= speakers.length - 1}
          onNext={handleNext}
        />
      ) : null}

      <ul className={PlayClasses.seats()}>
        {RoundRules.getSeatingOrder({ state: game }).map((player, turn) => {
          return (
            <PlayerCell
              key={player.id}
              player={player}
              seat={game.players.indexOf(player)}
              badge={<TurnBadge turn={turn} isActive={turn === current} />}
            />
          );
        })}
      </ul>
    </PhaseFrame>
  );
};
