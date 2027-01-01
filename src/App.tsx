import React from 'react';

import { ScreenTransition } from '@/components/screen-transition';
import { SkipLink } from '@/components/skip-link';
import { AppRoutes } from '@/constants';
import { useInputGuard, useTheme } from '@/hooks';
import { GroupEditScreen } from '@/screens/group-edit';
import { GroupsScreen } from '@/screens/groups';
import { HomeScreen } from '@/screens/home';
import { PlayScreen } from '@/screens/play';
import { RulesScreen } from '@/screens/rules';
import { SettingsScreen } from '@/screens/settings';
import { SetupScreen } from '@/screens/setup';
import { WordsScreen } from '@/screens/words';
import { useGameStore } from '@/stores';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

const Screens: React.FC = () => {
  const location = useLocation();

  return (
    <>
      <SkipLink />

      <ScreenTransition path={location.pathname}>
        <Routes location={location}>
          <Route path={AppRoutes.HOME} element={<HomeScreen />} />

          <Route path={AppRoutes.SETUP} element={<SetupScreen />} />

          <Route path={AppRoutes.PLAY} element={<PlayScreen />} />

          <Route path={AppRoutes.GROUPS} element={<GroupsScreen />} />

          <Route path={AppRoutes.GROUP_EDIT} element={<GroupEditScreen />} />

          <Route path={AppRoutes.WORDS} element={<WordsScreen />} />

          <Route path={AppRoutes.SETTINGS} element={<SettingsScreen />} />

          <Route path={AppRoutes.RULES} element={<RulesScreen />} />

          <Route path="*" element={<Navigate to={AppRoutes.HOME} replace />} />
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
  useInputGuard();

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
