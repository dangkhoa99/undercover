import React from 'react';

import { ScreenTransition } from '@/components/screen-transition';
import { SkipLink } from '@/components/skip-link';
import { AppRoutes } from '@/constants';
import { useTheme } from '@/hooks';
import { GroupEditPage } from '@/pages/GroupEditPage';
import { GroupsPage } from '@/pages/GroupsPage';
import { HomePage } from '@/pages/HomePage';
import { PlayPage } from '@/pages/PlayPage';
import { RulesPage } from '@/pages/RulesPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { SetupPage } from '@/pages/SetupPage';
import { WordsPage } from '@/pages/WordsPage';
import { useGameStore } from '@/stores';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';

const Screens: React.FC = () => {
  const location = useLocation();

  return (
    <>
      <SkipLink />

      <ScreenTransition path={location.pathname}>
        <Routes location={location}>
          <Route path={AppRoutes.HOME} element={<HomePage />} />

          <Route path={AppRoutes.SETUP} element={<SetupPage />} />

          <Route path={AppRoutes.PLAY} element={<PlayPage />} />

          <Route path={AppRoutes.GROUPS} element={<GroupsPage />} />

          <Route path={AppRoutes.GROUP_EDIT} element={<GroupEditPage />} />

          <Route path={AppRoutes.WORDS} element={<WordsPage />} />

          <Route path={AppRoutes.SETTINGS} element={<SettingsPage />} />

          <Route path={AppRoutes.RULES} element={<RulesPage />} />
        </Routes>
      </ScreenTransition>
    </>
  );
};

export const App: React.FC = () => {
  const isHydrated = useGameStore((state) => {
    return state.isHydrated;
  });

  useTheme();

  // Wait for IndexedDB so a reload never flashes an empty game or redirects away from /play.
  if (!isHydrated) {
    return null;
  }

  return (
    <BrowserRouter>
      <Screens />
    </BrowserRouter>
  );
};
