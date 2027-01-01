import React, { type ReactNode, useState } from 'react';

import { ConfirmDialog } from '@/components/confirm-dialog';
import { ScreenFrame } from '@/components/screen-frame';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { AppRoutes, Phases, RoleKeys, Roles } from '@/constants';
import { RoundRules } from '@/game';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

interface ScreenProps {
  title: string;
  /** Rule / hint line; scrolls with the content so the pinned header stays small. */
  subtitle?: string;
  /** Hide the "remaining infiltrators" panel (e.g. on the result screen). */
  hideStatus?: boolean;
  /** Pinned primary action(s). */
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Common frame for every in-game phase. Back button, title and the infiltrator count stay pinned,
 * the player grid scrolls, and the action buttons stay pinned at the bottom.
 */
export const Screen: React.FC<ScreenProps> = ({
  title,
  subtitle,
  hideStatus = false,
  footer,
  children,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const game = useGameStore((s) => s.game);
  const endGame = useGameStore((s) => s.endGame);
  const [leaving, setLeaving] = useState(false);

  const remaining = game ? RoundRules.getRemainingInfiltrators({ state: game }) : null;
  // Once the game is over, the result screen has its own Home button.
  const canLeave = game !== null && game.phase !== Phases.FINISHED;

  const handleLeave = () => {
    endGame();
    void navigate(AppRoutes.SETUP, { replace: true });
  };

  return (
    <ScreenFrame
      title={title}
      onBack={canLeave ? () => setLeaving(true) : undefined}
      actions={
        game && game.round > 0 ? (
          <Badge variant="secondary">{t('play.round', { n: game.round })}</Badge>
        ) : undefined
      }
      header={
        remaining &&
        !hideStatus && (
          <Card size="sm">
            <CardContent className="flex flex-col items-center gap-1 text-center">
              <p className="text-sm text-muted-foreground">{t('play.remaining')}</p>

              <p className="flex gap-4 font-semibold">
                <span className="text-undercover">
                  {t(RoleKeys.NAME[Roles.UNDERCOVER])}: {remaining.undercover}
                </span>

                <span className="text-mrwhite">
                  {t(RoleKeys.NAME[Roles.MR_WHITE])}: {remaining.mrWhite}
                </span>
              </p>
            </CardContent>
          </Card>
        )
      }
      footer={footer}
    >
      {subtitle !== undefined && (
        <p className="min-h-12 text-center text-muted-foreground">{subtitle}</p>
      )}

      {children}

      <ConfirmDialog
        open={leaving}
        onCancel={() => setLeaving(false)}
        onConfirm={handleLeave}
        title={t('play.leave.title')}
        description={t('play.leave.warning')}
        confirmLabel={t('play.leave.confirm')}
      />
    </ScreenFrame>
  );
};
