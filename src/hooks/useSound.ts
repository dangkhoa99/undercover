import { useCallback } from 'react';

import { type TSound } from '@/constants';
import { SoundPlayer } from '@/helpers/sound-player';
import { useSettingsStore } from '@/stores';

/** Plays a sound unless the player turned sound off. */
export const useSound = () => {
  const isOn = useSettingsStore((state) => {
    return state.sound;
  });

  return useCallback(
    (opts: { sound: TSound }) => {
      if (isOn) {
        SoundPlayer.play(opts);
      }
    },
    [isOn],
  );
};
