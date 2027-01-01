import App from '@/App';
import i18n from '@/i18n';
import { useGameStore } from '@/store/gameStore';
import { useSettingsStore } from '@/store/settingsStore';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { reloadStorage } from './seed';

export const resetApp = async () => {
  await i18n.changeLanguage('en');
  useSettingsStore.setState(useSettingsStore.getInitialState(), true);
  useGameStore.setState(useGameStore.getInitialState(), true);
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
