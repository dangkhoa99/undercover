import { App } from '@/App';
import { i18n } from '@/i18n';
import { useGameStore, useSettingsStore } from '@/stores';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { bootFromStorage, reloadStorage } from './seed';

export const resetApp = async () => {
  await i18n.changeLanguage('en');
  useSettingsStore.setState(useSettingsStore.getInitialState(), true);
  useGameStore.setState({ ...useGameStore.getInitialState(), isHydrated: true }, true);
  window.history.replaceState(null, '', '/');
};

export const openApp = (opts: { path: string }) => {
  window.history.replaceState(null, '', opts.path);
  const user = userEvent.setup();
  render(<App />);

  return { user };
};

/** A browser reload: same address, everything read back from storage. */
export const reloadApp = async () => {
  await reloadStorage();

  return openApp({ path: window.location.pathname });
};

/** A first page load over data that is already on the device. */
export const openAppOnSaved = async (opts: { game: string | Error }) => {
  await bootFromStorage(opts);

  return openApp({ path: '/' });
};
