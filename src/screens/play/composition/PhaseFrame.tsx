import React, { useState } from 'react';

import { ConfirmDialog } from '@/components/confirm-dialog';
import { ScreenFrame } from '@/components/screen-frame';
import { Badge } from '@/components/ui/badge';
import { AppRoutes, Phases } from '@/constants';
import { type IGameState, RoundRules } from '@/game';
import { useGo } from '@/hooks';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';
import { Remaining } from './Remaining';

interface IProps {
  game: IGameState;
  title: string;
  /** Rule or hint line; scrolls with the content so the pinned header stays small. */
  subtitle?: string;
  /** Pinned primary action(s). */
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Common frame of every phase. Back button, title and the infiltrator count stay pinned, the
 * content scrolls, and the actions stay at the bottom. A finished game shows neither the count
 * nor Back: the result has its own Home button.
 */
export const PhaseFrame: React.FC<IProps> = ({ game, title, subtitle, footer, children }) => {
  const { t } = useTranslation();
  const go = useGo();
  const endGame = useGameStore((state) => {
    return state.endGame;
  });
  const [isLeaving, setLeaving] = useState(false);

  const isFinished = game.phase === Phases.FINISHED;

  const handleAskLeave = () => {
    setLeaving(true);
  };

  const handleStay = () => {
    setLeaving(false);
  };

  const handleLeave = () => {
    endGame();
    go({ to: AppRoutes.SETUP, options: { replace: true } });
  };

  return (
    <ScreenFrame
      title={title}
      onBack={isFinished ? undefined : handleAskLeave}
      actions={
        game.round > 0 ? (
          <Badge variant="secondary">{t('play.round', { n: game.round })}</Badge>
        ) : undefined
      }
      header={
        isFinished ? null : <Remaining {...RoundRules.getRemainingInfiltrators({ state: game })} />
      }
      footer={footer}
    >
      {subtitle === undefined ? null : <p className={PlayClasses.subtitle()}>{subtitle}</p>}

      {children}

      <ConfirmDialog
        open={isLeaving}
        onCancel={handleStay}
        onConfirm={handleLeave}
        title={t('play.leave.title')}
        description={t('play.leave.warning')}
        confirmLabel={t('play.leave.confirm')}
      />
    </ScreenFrame>
  );
};
