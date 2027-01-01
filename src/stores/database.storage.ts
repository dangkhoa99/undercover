import { del, get, set } from 'idb-keyval';
import { type StateStorage } from 'zustand/middleware';

/** IndexedDB behind the zustand `persist` middleware. A failed write is reported, never thrown. */
export const databaseStorage: StateStorage = {
  getItem: (name) => {
    return get<string>(name).then((value) => {
      return value ?? null;
    });
  },
  setItem: (name, value) => {
    return set(name, value).catch(reportError);
  },
  removeItem: (name) => {
    return del(name).catch(reportError);
  },
};
