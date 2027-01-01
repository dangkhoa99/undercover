import React from 'react';

import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';
import { TurnBadgeMotion } from '../common/constants';

interface IProps {
  /** Zero-based speaking turn; displayed as turn + 1. */
  turn: number;
  /** The player currently speaking. */
  isActive: boolean;
}

/** Numbered badge on an avatar showing the player's speaking turn. */
export const TurnBadge: React.FC<IProps> = ({ turn, isActive }) => {
  const { t } = useTranslation();

  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ ...TurnBadgeMotion.SPRING, delay: turn * TurnBadgeMotion.STAGGER }}
      className={PlayClasses.turnBadge({ isActive })}
    >
      <span className="sr-only">{t('play.turn', { n: turn + 1 })}</span>

      <span aria-hidden>{turn + 1}</span>
    </motion.span>
  );
};
