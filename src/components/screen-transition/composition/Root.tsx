import React from 'react';

import { useArmInputGuard } from '@/hooks';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ScreenTransitionClasses } from '../common/classes';
import { ScreenMotion } from '../common/constants';
import { useDirection, useIsDesktop } from '../common/hooks';
import { ScreenVariants } from '../common/variants';

interface IProps {
  /** Pathname of the screen shown: a new one is a new screen. */
  path: string;
  children: React.ReactNode;
}

/** iOS-style push (slide in from the right) and pop (slide out to the right) between screens. */
export const Root: React.FC<IProps> = ({ path, children }) => {
  const isDesktop = useIsDesktop();
  const direction = useDirection({ path });

  useArmInputGuard(path);

  if (isDesktop) {
    return (
      <div className={ScreenTransitionClasses.screen()}>
        <div className={ScreenTransitionClasses.scroller()}>{children}</div>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user" transition={ScreenMotion.TRANSITION}>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={path}
          custom={direction}
          variants={ScreenVariants.PAGE}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ ...ScreenMotion.TRANSITION, zIndex: { duration: 0 } }}
          className={ScreenTransitionClasses.screen()}
        >
          <div className={ScreenTransitionClasses.scroller()}>{children}</div>

          <motion.div variants={ScreenVariants.SCRIM} className={ScreenTransitionClasses.scrim()} />
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
};
