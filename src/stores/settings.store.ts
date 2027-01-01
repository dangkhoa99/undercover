import {
  LocalStorageKeys,
  SoundSettings,
  ThemeSettings,
  TimerSettings,
  type TTheme,
} from '@/constants';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ISettingsStore {
  /** Seconds each player gets to describe their word; 0 turns the timer off. */
  describeSeconds: number;
  sound: boolean;
  theme: TTheme;
  setDescribeSeconds: (opts: { seconds: number }) => void;
  setSound: (opts: { isOn: boolean }) => void;
  setTheme: (opts: { theme: TTheme }) => void;
}

/** Small preferences that survive reloads; independent from the game itself. */
export const useSettingsStore = create<ISettingsStore>()(
  persist(
    (set) => {
      return {
        describeSeconds: TimerSettings.DEFAULT,
        sound: SoundSettings.DEFAULT_ON,
        theme: ThemeSettings.DEFAULT,
        setDescribeSeconds: (opts) => {
          set({ describeSeconds: opts.seconds });
        },
        setSound: (opts) => {
          set({ sound: opts.isOn });
        },
        setTheme: (opts) => {
          set({ theme: opts.theme });
        },
      };
    },
    { name: LocalStorageKeys.SETTINGS },
  ),
);
