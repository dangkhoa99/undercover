import { useEffect } from 'react';

/** While `active`, the browser's own prompt covers closing the tab or reloading. */
export const useUnloadWarning = (opts: { isActive: boolean }) => {
  const { isActive } = opts;

  useEffect(() => {
    if (!isActive) {
      return () => {};
    }

    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };

    window.addEventListener('beforeunload', warn);

    return () => {
      window.removeEventListener('beforeunload', warn);
    };
  }, [isActive]);
};
