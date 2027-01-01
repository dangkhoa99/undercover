import React, { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sounds } from '@/constants';
import { useCountdown, useSound } from '@/hooks';
import { useTranslation } from 'react-i18next';
import { PlayClasses } from '../common/classes';
import { SpeakerTimer } from '../common/constants';

interface IProps {
  /** Name of the player whose turn it is. */
  name: string;
  /** Turn index; changing it restarts the countdown. */
  turn: number;
  seconds: number;
  isLast: boolean;
  onNext: () => void;
}

/** Whose turn it is, a countdown for that turn and a button to pass to the next speaker. */
export const SpeakerBar: React.FC<IProps> = ({ name, turn, seconds, isLast, onNext }) => {
  const { t } = useTranslation();
  const left = useCountdown({ seconds, resetKey: turn });
  const play = useSound();

  useEffect(() => {
    if (left === 0) {
      play({ sound: Sounds.TIME_UP });
    } else if (left <= SpeakerTimer.WARNING_FROM && left < seconds) {
      play({ sound: Sounds.TICK });
    }

    return () => {};
  }, [left, seconds, play]);

  return (
    <Card size="sm">
      <CardContent className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">{t('play.describe.speaking')}</p>

          <p className="truncate text-lg font-bold">{name}</p>
        </div>

        <span
          aria-live="off"
          className={PlayClasses.timeLeft({ isWarning: left <= SpeakerTimer.WARNING_FROM })}
        >
          {left}
        </span>

        <output className="sr-only">
          {left === 0 ? t('play.describe.timeUp', { name }) : null}
        </output>

        <Button disabled={isLast} onClick={onNext}>
          {t('play.describe.next')}
        </Button>
      </CardContent>
    </Card>
  );
};
