import { ActionTypes, Phases, Roles, Teams, type TRole, type TTeam } from '@/constants';
import { GameCreator, type IGameState, RoleSetup, RoundRules, ScoreRules, type TRng } from '@/game';
import { describe, expect, test } from 'bun:test';
import { createSeededRng, PAIR, play } from '../helpers/game';

const SEEDS_PER_SIZE = 100;

/** Every round ousts a player, so no game needs more steps than this. */
const MAX_STEPS = 200;

const PLAYER_COUNTS = Array.from({ length: 18 }, (_item, index) => {
  return index + 3;
});

const POINTS: Record<TTeam, Record<TRole, number>> = {
  [Teams.CIVILIANS]: { [Roles.CIVILIAN]: 3, [Roles.UNDERCOVER]: 0, [Roles.MR_WHITE]: 0 },
  [Teams.INFILTRATORS]: { [Roles.CIVILIAN]: 0, [Roles.UNDERCOVER]: 9, [Roles.MR_WHITE]: 7 },
  [Teams.MR_WHITE]: { [Roles.CIVILIAN]: 0, [Roles.UNDERCOVER]: 0, [Roles.MR_WHITE]: 7 },
};

const choose = <Item>(items: readonly Item[], rng: TRng): Item => {
  return items[Math.floor(rng() * items.length)];
};

const step = (state: IGameState, rng: TRng): IGameState => {
  switch (state.phase) {
    case Phases.REVEAL: {
      const card = choose(
        state.players.filter((player) => {
          return !player.revealed;
        }),
        rng,
      );

      return play(
        state,
        { type: ActionTypes.CONFIRM_CARD, playerId: card.id, name: `N${card.id}` },
        rng,
      );
    }
    case Phases.DESCRIBE: {
      return play(state, { type: ActionTypes.START_VOTE }, rng);
    }
    case Phases.VOTE: {
      if (rng() < 0.2) {
        return play(state, { type: ActionTypes.DESCRIBE_AGAIN }, rng);
      }

      const target = choose(RoundRules.getAlivePlayers({ state }), rng);

      return play(state, { type: ActionTypes.ELIMINATE, playerId: target.id }, rng);
    }
    case Phases.GUESS: {
      const guess = rng() < 0.3 ? state.civilianWord : 'wrong';

      return play(state, { type: ActionTypes.SUBMIT_GUESS, guess }, rng);
    }
    case Phases.ELIMINATION: {
      return play(state, { type: ActionTypes.NEXT_ROUND }, rng);
    }
    case Phases.FINISHED: {
      return state;
    }
  }
};

const playGame = (playerCount: number, seed: number): IGameState => {
  const rng = createSeededRng({ seed });
  let state = GameCreator.create({
    playerCount,
    roleConfig: RoleSetup.getSuggested({ playerCount }),
    wordPair: PAIR,
    rng,
  });

  for (let count = 0; count < MAX_STEPS && state.phase !== Phases.FINISHED; count++) {
    state = step(state, rng);
  }

  return state;
};

const assertOutcome = (state: IGameState, label: string) => {
  expect(state.phase, label).toBe(Phases.FINISHED);
  const winner = state.winner;
  expect(Teams.isValid(winner), label).toBe(true);

  if (!winner) {
    return;
  }

  const alive = state.players.filter((player) => {
    return player.alive;
  });
  const civilians = alive.filter((player) => {
    return player.role === Roles.CIVILIAN;
  }).length;

  if (winner === Teams.CIVILIANS) {
    expect(civilians, label).toBe(alive.length);
  }

  if (winner === Teams.INFILTRATORS) {
    expect(civilians, label).toBeLessThanOrEqual(1);
    expect(alive.length, label).toBeGreaterThan(civilians);
  }

  const scores = ScoreRules.getScores({ state });

  for (const player of state.players) {
    expect(scores[player.id], label).toBe(POINTS[winner][player.role]);
  }
};

describe('whole games', () => {
  test.each(PLAYER_COUNTS)('with %i players end with one winner and its points', (playerCount) => {
    for (let seed = 0; seed < SEEDS_PER_SIZE; seed++) {
      assertOutcome(playGame(playerCount, seed), `players=${playerCount} seed=${seed}`);
    }
  });

  test('reach every winner', () => {
    const winners = new Set(
      Array.from({ length: SEEDS_PER_SIZE }, (_item, seed) => {
        return playGame(8, seed).winner;
      }),
    );

    expect(winners).toEqual(new Set(Teams.values()));
  });
});
