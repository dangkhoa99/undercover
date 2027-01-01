import React, { type ReactNode } from 'react';

import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Teams, type TTeam } from '@/constants';
import { cn } from '@/helpers/class-name';
import { Ghost, Trophy, Users, VenetianMask } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

class SplashStyle {
  static readonly TROPHY_INITIAL = { scale: 0, rotate: -20 };
  static readonly TROPHY_ANIMATE = { scale: 1, rotate: 0 };
  static readonly TROPHY_TRANSITION = {
    type: 'spring',
    stiffness: 260,
    damping: 14,
    delay: 0.1,
  } as const;

  /** Gradient of the splash per winning team. */
  static readonly BACKGROUND: Record<TTeam, string> = {
    [Teams.CIVILIANS]: 'from-splash-civilians-top to-splash-civilians-bottom',
    [Teams.INFILTRATORS]: 'from-splash-infiltrators-top to-splash-infiltrators-bottom',
    [Teams.MR_WHITE]: 'from-splash-mrwhite-top to-splash-mrwhite-bottom',
  };
}

const SPLASH_ICONS: Record<TTeam, ReactNode> = {
  [Teams.CIVILIANS]: <Users aria-hidden className="size-20" />,
  [Teams.INFILTRATORS]: (
    <>
      <VenetianMask aria-hidden className="size-20" />
      <Ghost aria-hidden className="size-20" />
    </>
  ),
  [Teams.MR_WHITE]: <Ghost aria-hidden className="size-20" />,
};

interface WinnerSplashProps {
  winner: TTeam;
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const WinnerSplash: React.FC<WinnerSplashProps> = ({
  winner,
  title,
  open,
  onOpenChange,
}) => {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="overflow-hidden p-0">
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          className={cn(
            'flex flex-col items-center gap-6 bg-gradient-to-b',
            'px-6 pt-10 pb-8',
            'text-zinc-900/85 outline-none',
            'focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset',
            SplashStyle.BACKGROUND[winner],
          )}
        >
          <motion.div
            initial={SplashStyle.TROPHY_INITIAL}
            animate={SplashStyle.TROPHY_ANIMATE}
            transition={SplashStyle.TROPHY_TRANSITION}
          >
            <Trophy aria-hidden className="size-16 text-trophy drop-shadow" />
          </motion.div>

          <div className="flex gap-4 drop-shadow">{SPLASH_ICONS[winner]}</div>

          <DialogTitle
            className={cn(
              'w-full rounded-lg px-4 py-3 text-balance shadow-lg',
              'text-2xl leading-tight font-extrabold',
              'bg-card-front text-on-card',
            )}
          >
            {title}
          </DialogTitle>

          <span className="text-sm opacity-90">{t('play.result.tapToContinue')}</span>
        </button>
      </DialogContent>
    </Dialog>
  );
};
