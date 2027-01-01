import { afterEach, spyOn } from 'bun:test';

/** Every `Math.random` call returns `value` until the current test ends. */
export const fixRandom = (value: number) => {
  const spy = spyOn(Math, 'random').mockReturnValue(value);

  afterEach(() => {
    spy.mockRestore();
  });
};
