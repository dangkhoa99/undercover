import React from 'react';

import { cn } from '@/helpers/class-name';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

class TurnBadgeStyle {
  /** Centred on the avatar's rim at 45° so it sits half inside the circle. */
  static readonly POSITION = 'absolute top-[14.6%] left-[85.4%] -translate-1/2';
  static readonly SPRING = { type: 'spring', stiffness: 500, damping: 24 } as const;
  static readonly STAGGER = 0.04;
}

interface TurnBadgeProps {
  /** Zero-based speaking turn; displayed as turn + 1. */
  turn: number;
  /** Highlights the player currently speaking. */
  active: boolean;
}

/** Numbered badge on an avatar showing the player's speaking turn. */
const TurnBadgeView: React.FC<TurnBadgeProps> = ({ turn, active }) => {
  const { t } = useTranslation();

  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ ...TurnBadgeStyle.SPRING, delay: turn * TurnBadgeStyle.STAGGER }}
      className={cn(
        TurnBadgeStyle.POSITION,
        'flex size-9 items-center justify-center rounded-full',
        'text-base font-extrabold tabular-nums ring-2 ring-background',
        active ? 'bg-primary text-primary-foreground' : 'bg-zinc-700 text-white',
      )}
    >
      <span className="sr-only">{t('play.turn', { n: turn + 1 })}</span>

      <span aria-hidden>{turn + 1}</span>
    </motion.span>
  );
};

export const TurnBadge = React.memo(TurnBadgeView);
