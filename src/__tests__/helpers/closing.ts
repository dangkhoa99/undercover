import { act } from '@testing-library/react';
import { afterEach, spyOn } from 'bun:test';

/**
 * Holds every dialog in its fade-out until `finish` is called, as a browser's CSS animation does:
 * happy-dom has none, so a closed dialog would leave at once.
 */
export const holdClosingDialogs = () => {
  const original: unknown = Reflect.get(Element.prototype, 'getAnimations');
  const waiting: (() => void)[] = [];

  const finished = () => {
    return new Promise<void>((resolve) => {
      waiting.push(resolve);
    });
  };

  Reflect.set(Element.prototype, 'getAnimations', () => {
    return [{ finished: finished(), pending: false, playState: 'running' }];
  });
  afterEach(() => {
    Reflect.set(Element.prototype, 'getAnimations', original);
  });

  return {
    finish: async () => {
      Reflect.set(Element.prototype, 'getAnimations', () => {
        return [];
      });
      await act(async () => {
        const done = waiting.splice(0);

        for (const resolve of done) {
          resolve();
        }

        await Promise.resolve();
      });
    },
  };
};

/** Everything the dialog on screen says, its avatar letter and its field included. */
export const dialogContent = () => {
  const dialog = document.querySelector('[role="dialog"]');
  const field = dialog?.querySelector('input');

  return dialog ? { text: dialog.textContent, field: field?.value ?? null } : null;
};

/** Errors thrown by event handlers: React reports them instead of throwing. */
export const watchErrors = () => {
  const errors: unknown[] = [];

  const report = spyOn(globalThis, 'reportError').mockImplementation((error) => {
    errors.push(error);
  });

  const listen = (event: Event) => {
    event.preventDefault();
    errors.push(event);
  };

  window.addEventListener('error', listen);
  afterEach(() => {
    window.removeEventListener('error', listen);
    report.mockRestore();
  });

  return errors;
};
