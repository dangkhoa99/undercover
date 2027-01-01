import React from 'react';

import { Avatar } from '@/components/avatar';
import { RoleKeys } from '@/constants';
import { type IPlayer } from '@/game';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';

interface IProps {
  player: IPlayer;
  /** Fixed seat index: keeps colour and grid position stable for the whole game. */
  seat: number;
  /** Overlay shown on the avatar of living players. */
  badge?: React.ReactNode;
  /** Makes the cell tappable (living players only). */
  onSelect?: (opts: { playerId: string }) => void;
}

/** One grid cell. Ousted players are greyed out and show their role. */
export const PlayerCell: React.FC<IProps> = ({ player, seat, badge, onSelect }) => {
  const { t } = useTranslation();
  const isOut = !player.alive;

  const body = (
    <>
      <div className="relative w-full">
        <Avatar
          name={player.name}
          index={seat}
          outRole={isOut ? player.role : undefined}
          className={PlayClasses.cellAvatar({ isOut })}
        />

        {isOut ? null : badge}
      </div>

      <span className={PlayClasses.seatName({ className: 'min-w-0' })}>{player.name}</span>

      {isOut ? (
        <span className="sr-only">
          {t('play.vote.outAs', { role: t(RoleKeys.NAME[player.role]) })}
        </span>
      ) : null}
    </>
  );

  if (onSelect && !isOut) {
    return (
      <li>
        <button
          type="button"
          aria-label={t('play.vote.select', { name: player.name })}
          onClick={() => {
            onSelect({ playerId: player.id });
          }}
          className={PlayClasses.cellButton()}
        >
          {body}
        </button>
      </li>
    );
  }

  return (
    <li>
      <div className={PlayClasses.cell()}>{body}</div>
    </li>
  );
};
