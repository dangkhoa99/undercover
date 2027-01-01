import React from 'react';

import { Slider } from '@/components/ui/slider';
import { PlayerLimits } from '@/constants';
import { useGameStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { SetupClasses } from '../common/classes';

export const PlayerCount: React.FC = () => {
  const { t } = useTranslation();
  const count = useGameStore((state) => {
    return state.playerCount;
  });
  const setPlayerCount = useGameStore((state) => {
    return state.setPlayerCount;
  });

  const handleChange = (value: number | readonly number[]) => {
    setPlayerCount({ playerCount: typeof value === 'number' ? value : value[0] });
  };

  return (
    <section className={SetupClasses.playerCount()}>
      <h1 className={SetupClasses.heading()}>{t('setup.players', { count })}</h1>

      <Slider
        aria-label={t('setup.playersLabel')}
        min={PlayerLimits.MIN}
        max={PlayerLimits.MAX}
        step={1}
        value={[count]}
        onValueChange={handleChange}
      />
    </section>
  );
};
