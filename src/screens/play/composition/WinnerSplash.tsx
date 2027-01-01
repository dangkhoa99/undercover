import React from 'react';

import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Teams, type TTeam } from '@/constants';
import { useArmInputGuard } from '@/hooks';
import { Ghost, Trophy, Users, VenetianMask } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { SplashStyle } from '../common/constants';
import { ResultClasses } from '../common/result-classes';

const SPLASH_ICONS: Record<TTeam, React.ReactNode> = {
  [Teams.CIVILIANS]: <Users aria-hidden className="size-20" />,
  [Teams.INFILTRATORS]: (
    <>
      <VenetianMask aria-hidden className="size-20" />
      <Ghost aria-hidden className="size-20" />
    </>
  ),
  [Teams.MR_WHITE]: <Ghost aria-hidden className="size-20" />,
};

interface IProps {
  winner: TTeam;
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const WinnerSplash: React.FC<IProps> = ({ winner, title, open, onOpenChange }) => {
  const { t } = useTranslation();

  useArmInputGuard(open);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="overflow-hidden p-0">
        <button
          type="button"
          onClick={() => {
            onOpenChange(false);
          }}
          className={ResultClasses.splash({ background: SplashStyle.BACKGROUND[winner] })}
        >
          <motion.div
            initial={SplashStyle.TROPHY_INITIAL}
            animate={SplashStyle.TROPHY_ANIMATE}
            transition={SplashStyle.TROPHY_TRANSITION}
          >
            <Trophy aria-hidden className="size-16 text-trophy drop-shadow" />
          </motion.div>

          <div className="flex gap-4 drop-shadow">{SPLASH_ICONS[winner]}</div>

          <DialogTitle className={ResultClasses.splashTitle()}>{title}</DialogTitle>

          <span className="text-sm opacity-90">{t('play.result.tapToContinue')}</span>
        </button>
      </DialogContent>
    </Dialog>
  );
};
