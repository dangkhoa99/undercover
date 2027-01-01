import { type TPickStep } from './constants';

/** The card being taken: nothing is stored until the word is dismissed with OK. */
export interface IPicked {
  playerId: string;
  step: TPickStep;
  name: string;
}
