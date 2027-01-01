import React from 'react';

import { Avatar } from '@/components/avatar';
import { type IPlayer } from '@/game';
import { PlayClasses } from '../common/classes';
import { FaceDownCard } from './FaceDownCard';

interface IProps {
  players: IPlayer[];
  onPick: (opts: { playerId: string }) => void;
}

/** Grid of seats: revealed players show avatar and name, others a face-down card. */
export const CardGrid: React.FC<IProps> = ({ players, onPick }) => {
  return (
    <ul className={PlayClasses.seats()}>
      {players.map((player, index) => {
        return (
          <li key={player.id} className={PlayClasses.seat()}>
            {player.revealed ? (
              <>
                <Avatar name={player.name} index={index} className="w-full" />

                <span className={PlayClasses.seatName({})}>{player.name}</span>
              </>
            ) : (
              <FaceDownCard
                index={index}
                onPick={() => {
                  onPick({ playerId: player.id });
                }}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
};
