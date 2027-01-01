import { PlayerLimits } from '@/constants';
import { type ISetupSlice, type TGameSliceCreator } from './types';

export const createSetupSlice: TGameSliceCreator<ISetupSlice> = (set) => {
  return {
    playerCount: PlayerLimits.DEFAULT,
    roleConfig: null,
    setPlayerCount: (opts) => {
      set({ playerCount: opts.playerCount, roleConfig: null });
    },
    setRoleConfig: (opts) => {
      set({ roleConfig: opts.roleConfig });
    },
  };
};
