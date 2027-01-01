import { CustomWords, Difficulties, Languages } from '@/constants';
import { IdGenerator } from './id-generator';
import { type IWordsSlice, type TGameSliceCreator } from './types';

export const createWordsSlice: TGameSliceCreator<IWordsSlice> = (set, get) => {
  return {
    customWords: { [Languages.EN]: [], [Languages.VI]: [] },
    addCustomWord: (opts) => {
      const { language, a, b } = opts;
      const { customWords } = get();
      const entry = {
        id: `${CustomWords.ID_PREFIX}${IdGenerator.create()}`,
        category: CustomWords.CATEGORY,
        difficulty: Difficulties.MEDIUM,
        a,
        b,
      };
      set({ customWords: { ...customWords, [language]: [...customWords[language], entry] } });
    },
    removeCustomWord: (opts) => {
      const { language, id } = opts;
      const { customWords } = get();
      const kept = customWords[language].filter((entry) => {
        return entry.id !== id;
      });
      set({ customWords: { ...customWords, [language]: kept } });
    },
  };
};
