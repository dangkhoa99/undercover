import React from 'react';

import { type HTMLMotionProps, motion } from 'motion/react';
import { IconButtonClasses } from '../common/classes';
import { Press } from '../common/constants';

/**
 * Round "liquid glass" icon button (see `.glass` in index.css). Like iOS it grows under the
 * finger with a springy overshoot rather than shrinking.
 */
export const Root: React.FC<HTMLMotionProps<'button'>> = ({ className, ...props }) => {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: Press.SCALE }}
      transition={Press.SPRING}
      className={IconButtonClasses.root({ className })}
      {...props}
    />
  );
};
