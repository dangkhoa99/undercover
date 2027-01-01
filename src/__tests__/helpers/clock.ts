import { InputGuard } from '@/helpers/input-guard';
import { spyOn } from 'bun:test';

/** Stops the input guard's clock, so a test decides how long after a change a tap arrives. */
export const holdClock = () => {
  let time = InputGuard.now();

  spyOn(InputGuard, 'now').mockImplementation(() => {
    return time;
  });

  return {
    pass: (milliseconds: number) => {
      time += milliseconds;
    },
  };
};
