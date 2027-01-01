import { type IRoleConfig, type TLanguage } from '@/constants';
import {
  type IGameState,
  type IGroup,
  type IPendingWord,
  type IWordEntry,
  type TGameAction,
} from '@/game';
import { type StateCreator } from 'zustand';

export interface ISetupSlice {
  playerCount: number;
  /** `null` uses the suggested roles of the player count. */
  roleConfig: IRoleConfig | null;
  /** A new player count goes back to the suggested roles. */
  setPlayerCount: (opts: { playerCount: number }) => void;
  setRoleConfig: (opts: { roleConfig: IRoleConfig | null }) => void;
}

export interface IGameSlice {
  game: IGameState | null;
  /** Word history of a table without a group, as `language:entryId`. A group keeps its own. */
  usedWords: string[];
  /** Group members in the order they pick cards this game; empty without a group. */
  pickQueue: string[];
  /** The pair dealt this game was already played, because every pair had been used. */
  isWordRepeated: boolean;
  pendingWord: IPendingWord | null;
  /** Deals roles and words from the setup. Throws when the setup is invalid. */
  startGame: (opts: { language: TLanguage }) => void;
  /** The only way a game moves on. A wrong action throws and changes nothing. */
  dispatch: (opts: { action: TGameAction }) => void;
  /** Drops the running game; the setup stays for a rematch. */
  endGame: () => void;
}

export interface IGroupsSlice {
  groups: IGroup[];
  /** Group whose names are offered when picking cards; `null` types names by hand. */
  groupId: string | null;
  /** Selects a group (or none) and sizes the table to it. */
  selectGroup: (opts: { groupId: string | null }) => void;
  /** Inserts the group, or replaces the one with its id. */
  saveGroup: (opts: { group: IGroup }) => void;
  deleteGroup: (opts: { groupId: string }) => void;
}

export interface IWordsSlice {
  /** Pairs written by the player, per language. */
  customWords: Record<TLanguage, IWordEntry[]>;
  addCustomWord: (opts: { language: TLanguage; a: string; b: string }) => void;
  removeCustomWord: (opts: { language: TLanguage; id: string }) => void;
}

export type TGameStore = ISetupSlice &
  IGameSlice &
  IGroupsSlice &
  IWordsSlice & {
    /** False until the saved data was read: nothing may decide "there is no game" before. */
    isHydrated: boolean;
  };

export type TGameSliceCreator<Slice> = StateCreator<TGameStore, [], [], Slice>;
