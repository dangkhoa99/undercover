import { cleanup } from '@testing-library/react';
import { afterEach, mock } from 'bun:test';
import { MotionGlobalConfig } from 'motion/react';

/** happy-dom has no IndexedDB: the saved game lives in a map. */
export const database = new Map<string, unknown>();

await mock.module('idb-keyval', () => {
  return {
    get: (key: string) => {
      return Promise.resolve(database.get(key));
    },
    set: (key: string, value: unknown) => {
      database.set(key, value);

      return Promise.resolve();
    },
    del: (key: string) => {
      database.delete(key);

      return Promise.resolve();
    },
    clear: () => {
      database.clear();

      return Promise.resolve();
    },
  };
});

MotionGlobalConfig.skipAnimations = true;

// happy-dom rejects `finished` of a cancelled animation, which a browser keeps quiet about.
Reflect.set(Element.prototype, 'animate', undefined);

afterEach(() => {
  cleanup();
  localStorage.clear();
  database.clear();
});
