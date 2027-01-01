import React, { useState, useSyncExternalStore } from 'react';

import { SkipLink } from '@/components/SkipLink';
import { AppRoutes } from '@/constants';
import { GroupEditPage } from '@/pages/GroupEditPage';
import { GroupsPage } from '@/pages/GroupsPage';
import { HomePage } from '@/pages/HomePage';
import { PlayPage } from '@/pages/PlayPage';
import { RulesPage } from '@/pages/RulesPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { SetupPage } from '@/pages/SetupPage';
import { WordsPage } from '@/pages/WordsPage';
import { AnimatePresence, motion, MotionConfig, type Variants } from 'motion/react';
import { type Location, Route, Routes, useLocation } from 'react-router-dom';

class RouteMotion {
  /** The page underneath moves only a fraction of the width, like a UINavigationController push. */
  static readonly PARALLAX = '-28%';
  static readonly TRANSITION = { duration: 0.45, ease: [0.32, 0.72, 0, 1] } as const;
  static readonly SCRIM_OPACITY = 0.5;

  /** Push/pop transitions are a touch-device idiom; wide (desktop) screens just swap pages. */
  static readonly DESKTOP_QUERY = '(min-width: 1024px) and (hover: hover)';

  /** Navigation-stack depth per path; unknown paths (group edit) count as the deepest level. */
  static readonly DEPTH: Record<string, number> = {
    [AppRoutes.HOME]: 0,
    [AppRoutes.SETUP]: 1,
    [AppRoutes.RULES]: 1,
    [AppRoutes.SETTINGS]: 1,
    [AppRoutes.GROUPS]: 2,
    [AppRoutes.PLAY]: 2,
    [AppRoutes.WORDS]: 2,
  };

  static readonly DEPTH_DEFAULT = 3;
}

/** How deep a screen sits in the navigation stack; deeper = "pushed", shallower = "popped". */
const depthOf = (pathname: string) => RouteMotion.DEPTH[pathname] ?? RouteMotion.DEPTH_DEFAULT;

const page: Variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? '100%' : RouteMotion.PARALLAX,
    zIndex: dir > 0 ? 2 : 1,
  }),
  center: { x: 0 },
  exit: (dir: number) => ({
    x: dir > 0 ? RouteMotion.PARALLAX : '100%',
    zIndex: dir > 0 ? 1 : 2,
  }),
};

/** Black scrim over the page that is covered, fading as it comes back into view. */
const scrim: Variants = {
  enter: (dir: number) => ({ opacity: dir > 0 ? 0 : RouteMotion.SCRIM_OPACITY }),
  center: { opacity: 0 },
  exit: (dir: number) => ({ opacity: dir > 0 ? RouteMotion.SCRIM_OPACITY : 0 }),
};

interface RouteTableProps {
  location: Location;
}

const RouteTable: React.FC<RouteTableProps> = ({ location }) => {
  return (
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
  );
};

const subscribeDesktop = (onChange: () => void) => {
  const mq = window.matchMedia(RouteMotion.DESKTOP_QUERY);
  mq.addEventListener('change', onChange);

  return () => mq.removeEventListener('change', onChange);
};

const isDesktop = () => window.matchMedia(RouteMotion.DESKTOP_QUERY).matches;

/** Routes with iOS-style push (slide in from the right) and pop (slide out to the right). */
export const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const desktop = useSyncExternalStore(subscribeDesktop, isDesktop);
  const [nav, setNav] = useState({ path: location.pathname, direction: 1 });

  // Direction is derived from stack depth so "back" feels like back however it was triggered.
  if (nav.path !== location.pathname) {
    setNav({
      path: location.pathname,
      direction: depthOf(location.pathname) >= depthOf(nav.path) ? 1 : -1,
    });
  }

  if (desktop) {
    return (
      <div className="fixed inset-0 overflow-hidden app-bg">
        <SkipLink />

        <div className="h-full overflow-y-auto">
          <RouteTable location={location} />
        </div>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user" transition={RouteMotion.TRANSITION}>
      <SkipLink />

      <AnimatePresence initial={false} custom={nav.direction}>
        <motion.div
          key={location.pathname}
          custom={nav.direction}
          variants={page}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ ...RouteMotion.TRANSITION, zIndex: { duration: 0 } }}
          className="fixed inset-0 overflow-hidden app-bg"
        >
          <div className="h-full overflow-y-auto">
            <RouteTable location={location} />
          </div>

          <motion.div
            variants={scrim}
            className="pointer-events-none absolute inset-0 z-50 bg-black"
          />
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
};
