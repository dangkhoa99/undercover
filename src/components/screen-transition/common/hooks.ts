import { useState, useSyncExternalStore } from 'react';

import { ScreenMotion } from './constants';

const subscribeDesktop = (onChange: () => void) => {
  const query = window.matchMedia(ScreenMotion.DESKTOP_QUERY);
  query.addEventListener('change', onChange);

  return () => {
    query.removeEventListener('change', onChange);
  };
};

const isDesktop = () => {
  return window.matchMedia(ScreenMotion.DESKTOP_QUERY).matches;
};

export const useIsDesktop = () => {
  return useSyncExternalStore(subscribeDesktop, isDesktop);
};

/** 1 for a push, -1 for a pop: from the stack depth, so "back" feels like back however it was triggered. */
export const useDirection = (opts: { path: string }) => {
  const { path } = opts;
  const [visit, setVisit] = useState({ path, direction: 1 });

  if (visit.path !== path) {
    const isDeeper = ScreenMotion.getDepth({ path }) >= ScreenMotion.getDepth(visit);
    setVisit({ path, direction: isDeeper ? 1 : -1 });
  }

  return visit.direction;
};
