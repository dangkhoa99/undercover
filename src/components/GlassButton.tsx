import React from 'react';

import { cn } from '@/helpers/class-name';
import { type HTMLMotionProps, motion } from 'motion/react';

/** Like iOS, a pressed glass button grows with a springy overshoot. */
class Press {
  static readonly SCALE = 1.18;
  static readonly SPRING = { type: 'spring', stiffness: 380, damping: 14 } as const;
}

/**
 * Round "liquid glass" icon button (see `.glass` in index.css). Like iOS it grows under the
 * finger with a springy overshoot rather than shrinking.
 */
export const GlassButton: React.FC<HTMLMotionProps<'button'>> = ({ className, ...props }) => {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: Press.SCALE }}
      transition={Press.SPRING}
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-full',
        'text-foreground glass',
        'outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        'disabled:pointer-events-none disabled:opacity-50',
        '[&_svg:not([class*="size-"])]:size-5',
        className,
      )}
      {...props}
    />
  );
};
