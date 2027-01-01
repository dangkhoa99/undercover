import { useLayoutEffect } from 'react';

import { InputGuard } from '@/helpers/input-guard';

/** Arms the input guard when this appears, and each time `shown` (what it displays) changes. */
export const useArmInputGuard = (shown: unknown) => {
  useLayoutEffect(() => {
    InputGuard.arm();
  }, [shown]);
};
