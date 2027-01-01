import { DatabaseKeys, SaveVersions } from '@/constants';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { databaseStorage } from './database.storage';
import { createGameSlice } from './game.slice';
import { createGroupsSlice } from './groups.slice';
import { createSetupSlice } from './setup.slice';
import { type TGameStore } from './types';
import { createWordsSlice } from './words.slice';

export const useGameStore = create<TGameStore>()(
  persist(
    (...api) => {
      return {
        ...createSetupSlice(...api),
        ...createGameSlice(...api),
        ...createGroupsSlice(...api),
        ...createWordsSlice(...api),
        isHydrated: false,
      };
    },
    {
      name: DatabaseKeys.GAME,
      version: SaveVersions.GAME,
      // Older data is dropped, not converted. Without this zustand logs an error.
      migrate: () => {
        return {};
      },
      storage: createJSONStorage(() => {
        return databaseStorage;
      }),
      partialize: (state) => {
        return {
          playerCount: state.playerCount,
          roleConfig: state.roleConfig,
          game: state.game,
          usedWords: state.usedWords,
          pickQueue: state.pickQueue,
          isWordRepeated: state.isWordRepeated,
          pendingWord: state.pendingWord,
          groups: state.groups,
          groupId: state.groupId,
          customWords: state.customWords,
        };
      },
      // Also runs after a failed read: the app must not wait forever.
      onRehydrateStorage: () => {
        return (_state, error) => {
          if (error) {
            reportError(error);
          }

          queueMicrotask(() => {
            useGameStore.setState({ isHydrated: true });
          });
        };
      },
    },
  ),
);
