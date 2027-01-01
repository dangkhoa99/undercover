import { InputGuard } from '@/helpers/input-guard';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, mock, spyOn } from 'bun:test';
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

// Tests act the moment something appears: to the input guard, each look at the clock is a second on.
// A test about the guard holds the clock itself (`holdClock`).
let guardClock: ReturnType<typeof spyOn> | null = null;

beforeEach(() => {
  let time = 0;

  guardClock = spyOn(InputGuard, 'now').mockImplementation(() => {
    time += 1000;

    return time;
  });
});

afterEach(() => {
  guardClock?.mockRestore();
  cleanup();
  localStorage.clear();
  database.clear();
});
