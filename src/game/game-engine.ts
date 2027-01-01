import { ApplicationError } from '@/common';
import { ActionTypes, Phases, Roles, Teams, type TPhase } from '@/constants';
import { type IElimination, type IGameState, type TGameAction, type TRng } from './game-types';
import { GuessRules } from './guess-rules';
import { NameRules } from './name-rules';
import { RoundRules } from './round-rules';
import { WinRules } from './win-rules';

export class GameEngine {
  private static readonly FIRST_ROUND = 1;

  /** Pure transition. Throws on an action that the state does not allow. */
  static reduce(opts: { state: IGameState; action: TGameAction; rng: TRng }): IGameState {
    const { state, action, rng } = opts;

    switch (action.type) {
      case ActionTypes.CONFIRM_CARD: {
        return this.confirmCard({ state, playerId: action.playerId, name: action.name, rng });
      }
      case ActionTypes.START_VOTE: {
        this.assertPhase({ state, phase: Phases.DESCRIBE });

        return { ...state, phase: Phases.VOTE };
      }
      case ActionTypes.DESCRIBE_AGAIN: {
        this.assertPhase({ state, phase: Phases.VOTE });

        return { ...state, phase: Phases.DESCRIBE };
      }
      case ActionTypes.ELIMINATE: {
        return this.eliminate({ state, playerId: action.playerId });
      }
      case ActionTypes.SUBMIT_GUESS: {
        return this.submitGuess({ state, guess: action.guess });
      }
      case ActionTypes.NEXT_ROUND: {
        this.assertPhase({ state, phase: Phases.ELIMINATION });

        return state.winner
          ? { ...state, phase: Phases.FINISHED }
          : RoundRules.startDescribe({ state, round: state.round + 1, rng });
      }
      default: {
        const unknownAction: never = action;

        throw ApplicationError.getError({
          message: `[GameEngine][reduce] unknown action ${JSON.stringify(unknownAction)} | send a TGameAction`,
        });
      }
    }
  }

  private static assertPhase(opts: { state: IGameState; phase: TPhase }): void {
    if (opts.state.phase !== opts.phase) {
      throw ApplicationError.getError({
        message: `[GameEngine][assertPhase] action needs phase ${opts.phase}, not ${opts.state.phase} | send only the actions of the current phase`,
      });
    }
  }

  private static confirmCard(opts: {
    state: IGameState;
    playerId: string;
    name: string;
    rng: TRng;
  }): IGameState {
    const { state, playerId, name, rng } = opts;
    this.assertPhase({ state, phase: Phases.REVEAL });
    const card = state.players.find((player) => {
      return player.id === playerId;
    });

    if (!card || card.revealed) {
      throw ApplicationError.getError({
        message: `[GameEngine][confirmCard] card ${playerId} cannot be picked | pick a face-down card`,
      });
    }

    const takenNames = state.players
      .filter((player) => {
        return player.revealed;
      })
      .map((player) => {
        return player.name;
      });
    const problem = NameRules.getProblem({ name, takenNames });

    if (problem) {
      throw ApplicationError.getError({
        message: `[GameEngine][confirmCard] invalid name ${problem} | check NameRules.getProblem first`,
      });
    }

    const players = state.players.map((player) => {
      return player.id === playerId ? { ...player, name: name.trim(), revealed: true } : player;
    });
    const next = { ...state, players };
    const isAllPicked = players.every((player) => {
      return player.revealed;
    });

    return isAllPicked
      ? RoundRules.startDescribe({ state: next, round: this.FIRST_ROUND, rng })
      : next;
  }

  private static eliminate(opts: { state: IGameState; playerId: string }): IGameState {
    const { state, playerId } = opts;
    this.assertPhase({ state, phase: Phases.VOTE });
    const target = state.players.find((player) => {
      return player.id === playerId;
    });

    if (!target?.alive) {
      throw ApplicationError.getError({
        message: `[GameEngine][eliminate] ${playerId} cannot be ousted | choose a living player`,
      });
    }

    const players = state.players.map((player) => {
      return player.id === playerId ? { ...player, alive: false } : player;
    });
    const elimination: IElimination = {
      round: state.round,
      playerId,
      role: target.role,
      guess: null,
    };
    const next: IGameState = { ...state, players, history: [...state.history, elimination] };

    return target.role === Roles.MR_WHITE
      ? { ...next, phase: Phases.GUESS, pendingGuesser: playerId }
      : this.announceElimination({ state: next });
  }

  private static submitGuess(opts: { state: IGameState; guess: string }): IGameState {
    const { state, guess } = opts;
    this.assertPhase({ state, phase: Phases.GUESS });

    // A blank answer is no guess: Mr. White keeps the only one he has.
    if (guess.trim() === '') {
      return state;
    }

    const lastIndex = state.history.length - 1;
    const history = state.history.map((elimination, index) => {
      return index === lastIndex ? { ...elimination, guess } : elimination;
    });
    const next = { ...state, history };

    return GuessRules.isCorrect({ guess, word: state.civilianWord })
      ? { ...next, phase: Phases.FINISHED, winner: Teams.MR_WHITE, pendingGuesser: null }
      : this.announceElimination({ state: next });
  }

  /** The ousting is always announced first; a decided game moves to the result on the next tap. */
  private static announceElimination(opts: { state: IGameState }): IGameState {
    return {
      ...opts.state,
      phase: Phases.ELIMINATION,
      winner: WinRules.getWinner({ players: opts.state.players }),
      pendingGuesser: null,
    };
  }
}
