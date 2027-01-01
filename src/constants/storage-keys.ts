/** `index.html` reads SETTINGS before the app loads; change both together. */
export class LocalStorageKeys {
  static readonly SETTINGS = 'undercover:settings';
  static readonly LANGUAGE = 'undercover:lang';
}

/** Keys in IndexedDB. */
export class DatabaseKeys {
  static readonly GAME = 'undercover:game';
}

/** Raise a version with every change to a stored value or shape: older data is dropped. */
export class SaveVersions {
  static readonly GAME = 2;
}
