import { AppRoutes } from '@/constants';
import { clear } from 'idb-keyval';

export class AppData {
  /** Wipes every saved game, group, custom word and setting, then reloads the app from home. */
  static clear(): Promise<void> {
    return clear().then(() => {
      localStorage.clear();
      window.location.assign(AppRoutes.HOME);
    });
  }
}
