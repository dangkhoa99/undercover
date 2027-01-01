import { ActionTypes, Phases } from '@/constants';
import { BuiltInWords } from '@/data/words';
import {
  GameCreator,
  GameEngine,
  GameRecorder,
  GroupRules,
  RoleSetup,
  Shuffle,
  WordHistory,
  WordPicker,
} from '@/game';
import { IdGenerator } from './id-generator';
import { type IGameSlice, type TGameSliceCreator } from './types';

export const createGameSlice: TGameSliceCreator<IGameSlice> = (set, get) => {
  return {
    game: null,
    usedWords: [],
    pickQueue: [],
    isWordRepeated: false,
    pendingWord: null,
    startGame: (opts) => {
      const { language } = opts;
      const { playerCount, roleConfig, usedWords, groups, groupId, pendingWord, customWords } =
        get();
      const group = groups.find((other) => {
        return other.id === groupId;
      });
      const usedIds = WordHistory.getUsedIds({ history: group?.usedWords ?? usedWords, language });

      // A word dealt but abandoned ("change word") is not recorded, yet must not come back at once.
      if (pendingWord?.language === language) {
        usedIds.push(pendingWord.entryId);
      }

      const picked = WordPicker.pick({
        entries: [...BuiltInWords.BY_LANGUAGE[language], ...customWords[language]],
        usedIds,
        rng: Math.random,
      });
      const game = GameCreator.create({
        playerCount,
        roleConfig: roleConfig ?? RoleSetup.getSuggested({ playerCount }),
        wordPair: picked.pair,
        rng: Math.random,
      });
      const members = group?.members ?? [];

      set({
        game,
        pickQueue: Shuffle.run({ items: members, rng: Math.random }).slice(0, playerCount),
        isWordRepeated: picked.isRepeated,
        pendingWord: { language, entryId: picked.entry.id },
      });
    },
    dispatch: (opts) => {
      const { action } = opts;
      const { game, groups, groupId, usedWords, pendingWord, isWordRepeated } = get();

      if (!game) {
        return;
      }

      const next = GameEngine.reduce({ state: game, action, rng: Math.random });

      if (next.phase === Phases.FINISHED) {
        const recorded = GameRecorder.record({
          game: next,
          groups,
          groupId,
          usedWords,
          pendingWord,
          isWordRepeated,
          newGroupId: IdGenerator.create(),
          now: Date.now(),
        });
        set({ game: next, pendingWord: null, ...recorded });

        return;
      }

      if (action.type === ActionTypes.CONFIRM_CARD) {
        // Names typed during a group game join the group for next time.
        const joined = groups.map((group) => {
          return group.id === groupId ? GroupRules.addMember({ group, name: action.name }) : group;
        });
        set({ game: next, groups: joined });

        return;
      }

      set({ game: next });
    },
    endGame: () => {
      set({ game: null, pendingWord: null });
    },
  };
};
