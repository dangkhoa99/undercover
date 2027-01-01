import { RoleSetup } from '@/game';
import { type IGroupsSlice, type TGameSliceCreator } from './types';

export const createGroupsSlice: TGameSliceCreator<IGroupsSlice> = (set, get) => {
  return {
    groups: [],
    groupId: null,
    selectGroup: (opts) => {
      const group = get().groups.find((other) => {
        return other.id === opts.groupId;
      });

      if (!group) {
        set({ groupId: null });

        return;
      }

      const playerCount = RoleSetup.toPlayerCount({ memberCount: group.members.length });
      set({ groupId: group.id, playerCount, roleConfig: null });
    },
    saveGroup: (opts) => {
      const { group } = opts;
      const { groups } = get();
      const isSaved = groups.some((other) => {
        return other.id === group.id;
      });
      const saved = isSaved
        ? groups.map((other) => {
            return other.id === group.id ? group : other;
          })
        : [...groups, group];
      set({ groups: saved });
    },
    deleteGroup: (opts) => {
      const { groups, groupId } = get();
      const kept = groups.filter((group) => {
        return group.id !== opts.groupId;
      });
      set({ groups: kept, groupId: groupId === opts.groupId ? null : groupId });
    },
  };
};
