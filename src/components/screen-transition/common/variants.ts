import { type Variants } from 'motion/react';
import { ScreenMotion } from './constants';

export class ScreenVariants {
  static readonly PAGE: Variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? '100%' : ScreenMotion.PARALLAX,
        zIndex: direction > 0 ? ScreenMotion.ABOVE : ScreenMotion.BELOW,
      };
    },
    center: { x: 0 },
    exit: (direction: number) => {
      return {
        x: direction > 0 ? ScreenMotion.PARALLAX : '100%',
        zIndex: direction > 0 ? ScreenMotion.BELOW : ScreenMotion.ABOVE,
      };
    },
  };

  /** Dark layer over the screen that is covered, fading as it comes back into view. */
  static readonly SCRIM: Variants = {
    enter: (direction: number) => {
      return { opacity: direction > 0 ? 0 : ScreenMotion.SCRIM_OPACITY };
    },
    center: { opacity: 0 },
    exit: (direction: number) => {
      return { opacity: direction > 0 ? ScreenMotion.SCRIM_OPACITY : 0 };
    },
  };
}
