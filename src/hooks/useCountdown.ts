import { useEffect, useState } from 'react';

class Countdown {
  static readonly TICK_MS = 1000;
}

/** Counts down once per second from `seconds`, restarting whenever `resetKey` changes. */
export const useCountdown = (opts: { seconds: number; resetKey: unknown }) => {
  const { seconds, resetKey } = opts;
  const [state, setState] = useState({ key: resetKey, left: seconds });

  // Restart during render when the speaker (key) changes, so no stale frame shows the old value.
  if (state.key !== resetKey) {
    setState({ key: resetKey, left: seconds });
  }

  useEffect(() => {
    if (state.left <= 0) {
      return () => {};
    }

    const id = setTimeout(() => {
      setState({ key: state.key, left: state.left - 1 });
    }, Countdown.TICK_MS);

    return () => {
      clearTimeout(id);
    };
  }, [state]);

  return state.left;
};
