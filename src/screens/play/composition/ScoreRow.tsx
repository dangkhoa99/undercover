import React from 'react';

import { Avatar } from '@/components/avatar';
import { Badge } from '@/components/ui/badge';
import { RoleClasses, RoleKeys } from '@/constants';
import { type IPlayer } from '@/game';
import { cn } from '@/helpers/class-name';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ScoreRowMotion } from '../common/constants';
import { ResultClasses } from '../common/result-classes';

interface IProps {
  player: IPlayer;
  /** Seat index, used for the avatar colour. */
  index: number;
  /** Position in the ranking; staggers the entrance animation. */
  rank: number;
  total: number;
  gain: number;
  /** Highest total on the board; the bar is scaled against it. */
  best: number;
  /** Round the player was voted out, if any. */
  outRound?: number;
  /** While true the row stays hidden (splash still showing). */
  hidden: boolean;
}

export const ScoreRow: React.FC<IProps> = (props) => {
  const { player, rank, hidden, gain, outRound } = props;
  const { t } = useTranslation();
  const hiddenState = { opacity: 0, y: ScoreRowMotion.HIDDEN_Y };
  const delay = rank * ScoreRowMotion.STAGGER;

  return (
    // Rows rise in one after another once the splash is dismissed.
    <motion.li
      initial={hiddenState}
      animate={hidden ? hiddenState : { opacity: 1, y: 0 }}
      transition={{ ...ScoreRowMotion.TRANSITION, delay }}
      className={ResultClasses.row({ isAlive: player.alive })}
    >
      <Avatar
        name={player.name}
        index={props.index}
        outRole={player.alive ? undefined : player.role}
        compact
        className="w-11 shrink-0 text-lg"
      />

      <div className="min-w-0 flex-1">
        <div className={ResultClasses.rowHead()}>
          <p className="min-w-0 truncate font-semibold">{player.name}</p>

          <p className={cn('shrink-0 text-xs', RoleClasses.TEXT[player.role])}>
            {t(RoleKeys.NAME[player.role])}
            {outRound === undefined ? null : (
              <span className="text-muted-foreground">
                {' · '}
                {t('play.result.outRound', { n: outRound })}
              </span>
            )}
          </p>
        </div>

        <div aria-hidden className={ResultClasses.bar()}>
          <motion.div
            className="h-full rounded-full bg-civilian"
            initial={{ width: 0 }}
            animate={{
              width: hidden
                ? 0
                : `${(props.total / props.best) * ScoreRowMotion.BAR_FULL_PERCENT}%`,
            }}
            transition={{
              ...ScoreRowMotion.BAR_TRANSITION,
              delay: ScoreRowMotion.BAR_TRANSITION.delay + delay,
            }}
          />
        </div>
      </div>

      <div className={ResultClasses.total()}>
        <span className="text-lg leading-none font-bold tabular-nums">{props.total}</span>

        <span className="text-xs text-muted-foreground">
          {gain > 0 ? (
            <Badge className={ResultClasses.gain()}>+{gain}</Badge>
          ) : (
            t('play.result.pts')
          )}
        </span>
      </div>
    </motion.li>
  );
};
