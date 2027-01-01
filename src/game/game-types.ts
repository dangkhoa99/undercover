import {
  type ActionTypes,
  type CustomWords,
  type TDifficulty,
  type TGroupColor,
  type TLanguage,
  type TPhase,
  type TRole,
  type TTeam,
  type TWordCategory,
} from '@/constants';

/** Returns a number in [0, 1), like `Math.random`. */
export type TRng = () => number;

export interface IPlayer {
  id: string;
  /** Placeholder ("Player 3") until the player picks their card and enters a name. */
  name: string;
  role: TRole;
  /** Mr. White has no word. */
  word: string | null;
  alive: boolean;
  /** True once the player picked a card, entered a name and saw their word. */
  revealed: boolean;
}

export interface IWordPair {
  civilian: string;
  undercover: string;
}

export interface IElimination {
  round: number;
  playerId: string;
  role: TRole;
  /** Mr. White's final guess, if the ousted player was Mr. White. */
  guess: string | null;
}

/** Plain objects and arrays only: the state is saved as JSON. */
export interface IGameState {
  /** Card order is seat order. */
  players: IPlayer[];
  civilianWord: string;
  undercoverWord: string;
  phase: TPhase;
  /** 1-based; 0 while cards are being picked. */
  round: number;
  /** Ids of the living players in the order they describe their word. */
  speakingOrder: string[];
  /** Mr. White waiting for their guess. */
  pendingGuesser: string | null;
  history: IElimination[];
  winner: TTeam | null;
}

export type TGameAction =
  | { type: typeof ActionTypes.CONFIRM_CARD; playerId: string; name: string }
  | { type: typeof ActionTypes.START_VOTE }
  | { type: typeof ActionTypes.DESCRIBE_AGAIN }
  | { type: typeof ActionTypes.ELIMINATE; playerId: string }
  | { type: typeof ActionTypes.SUBMIT_GUESS; guess: string }
  | { type: typeof ActionTypes.NEXT_ROUND };

export interface IWordEntry {
  id: string;
  category: TWordCategory | typeof CustomWords.CATEGORY;
  difficulty: TDifficulty;
  /** `a` and `b` become the civilian and undercover words, swapped at random when dealt. */
  a: string;
  b: string;
}

export interface IPickedWord {
  entry: IWordEntry;
  pair: IWordPair;
  /** Every entry had been used, so this pair was already played. */
  isRepeated: boolean;
}

/** The word dealt to the running game; it counts as played once the game finishes. */
export interface IPendingWord {
  language: TLanguage;
  entryId: string;
}

/** A saved set of friends: a rematch needs no typing and keeps a running scoreboard. */
export interface IGroup {
  id: string;
  /** Sequence number used for the default name. */
  number: number;
  /** `null` shows the localized default "Group {number}". */
  name: string | null;
  color: TGroupColor;
  /** Player names, in the order shown in the group. */
  members: string[];
  /** Total points per member name. */
  scores: Record<string, number>;
  /** Pairs this group has played, as `language:entryId`. */
  usedWords: string[];
  /** Epoch milliseconds of the last finished game. */
  lastPlayed: number | null;
}
