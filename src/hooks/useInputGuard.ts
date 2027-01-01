import { useEffect } from 'react';

import { InputGuard } from '@/helpers/input-guard';

const POINTER_EVENTS = ['pointerup', 'mousedown', 'mouseup', 'dblclick'] as const;

/** Keys that press the focused button or close a dialog; typing a character is never one. */
const isAction = (event: KeyboardEvent) => {
  const isTextField = event.target instanceof HTMLInputElement && event.target.type === 'text';

  return event.key === 'Enter' || event.key === 'Escape' || (event.key === ' ' && !isTextField);
};

const swallow = (event: Event) => {
  event.preventDefault();
  event.stopImmediatePropagation();
};

/**
 * Drops taps and key presses while the input guard is settling. It listens on the window in the
 * capture phase, ahead of every button, backdrop and dialog, so nothing falls through either.
 */
export const useInputGuard = () => {
  useEffect(() => {
    // A tap that started too early stays dropped, even if the finger lifts after the guard.
    let isTapDropped = false;

    const handlePointerDown = (event: Event) => {
      isTapDropped = InputGuard.isSettling();

      if (isTapDropped) {
        swallow(event);
      }
    };

    const handlePointer = (event: Event) => {
      if (isTapDropped || InputGuard.isSettling()) {
        swallow(event);
      }
    };

    const handleClick = (event: MouseEvent) => {
      // `detail` is 0 for a click made by a key, which no earlier tap speaks for.
      if ((isTapDropped && event.detail > 0) || InputGuard.isSettling()) {
        swallow(event);
      }

      isTapDropped = false;
    };

    const handleKey = (event: KeyboardEvent) => {
      // A held key repeats: one press is one action, however long it is held.
      if (isAction(event) && (event.repeat || InputGuard.isSettling())) {
        swallow(event);
      }
    };

    const listening = new AbortController();
    const options = { capture: true, signal: listening.signal };

    window.addEventListener('pointerdown', handlePointerDown, options);
    window.addEventListener('click', handleClick, options);
    window.addEventListener('keydown', handleKey, options);
    window.addEventListener('keyup', handleKey, options);

    for (const type of POINTER_EVENTS) {
      window.addEventListener(type, handlePointer, options);
    }

    return () => {
      listening.abort();
    };
  }, []);
};
