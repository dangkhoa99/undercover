import React from 'react';

import { AnimatedRoutes } from '@/components/AnimatedRoutes';
import { useTheme } from '@/hooks/useTheme';
import { useGameStore } from '@/stores';
import { BrowserRouter } from 'react-router-dom';

const App: React.FC = () => {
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
      <AnimatedRoutes />
    </BrowserRouter>
  );
};

export default App;
