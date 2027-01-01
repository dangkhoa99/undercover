import { ActionTypes, Phases, Roles } from '@/constants';
import { BuiltInWords } from '@/data/words';
import { useGameStore } from '@/stores';
import { beforeEach, describe, expect, test } from 'bun:test';

const store = () => {
  return useGameStore.getState();
};

const game = () => {
  const state = store().game;
  expect(state).not.toBeNull();

  return state ?? expect.unreachable();
};

/** Picks every card, typing `names` by seat, then ousts the infiltrators one by one. */
const playToTheEnd = (names: readonly string[]) => {
  const cards = [...game().players.entries()];

  for (const [seat, card] of cards) {
    store().dispatch({
      action: { type: ActionTypes.CONFIRM_CARD, playerId: card.id, name: names[seat] },
    });
  }

  const infiltrators = game().players.filter((player) => {
    return player.role !== Roles.CIVILIAN;
  });

  for (const target of infiltrators) {
    if (game().phase === Phases.ELIMINATION) {
      store().dispatch({ action: { type: ActionTypes.NEXT_ROUND } });
    }

    if (game().phase !== Phases.DESCRIBE) {
      break;
    }

    store().dispatch({ action: { type: ActionTypes.START_VOTE } });
    store().dispatch({ action: { type: ActionTypes.ELIMINATE, playerId: target.id } });

    if (game().phase === Phases.GUESS) {
      store().dispatch({ action: { type: ActionTypes.SUBMIT_GUESS, guess: 'wrong' } });
    }
  }

  store().dispatch({ action: { type: ActionTypes.NEXT_ROUND } });
};

beforeEach(() => {
  useGameStore.setState(useGameStore.getInitialState(), true);
});

describe('setup', () => {
  test('a new player count goes back to the suggested roles', () => {
    store().setRoleConfig({ roleConfig: { undercover: 3, mrWhite: 0 } });
    store().setPlayerCount({ playerCount: 5 });

    expect(store().playerCount).toBe(5);
    expect(store().roleConfig).toBeNull();
  });

  test('deals the chosen roles', () => {
    store().setPlayerCount({ playerCount: 5 });
    store().setRoleConfig({ roleConfig: { undercover: 2, mrWhite: 0 } });
    store().startGame({ language: 'en' });

    const roles = game().players.map((player) => {
      return player.role;
    });

    expect(roles.sort()).toEqual([
      Roles.CIVILIAN,
      Roles.CIVILIAN,
      Roles.CIVILIAN,
      Roles.UNDERCOVER,
      Roles.UNDERCOVER,
    ]);
    expect(store().pickQueue).toEqual([]);
    expect(store().pendingWord?.language).toBe('en');
  });

  test('refuses an invalid setup and keeps no game', () => {
    store().setRoleConfig({ roleConfig: { undercover: 0, mrWhite: 0 } });

    expect(() => {
      store().startGame({ language: 'en' });
    }).toThrow();
    expect(store().game).toBeNull();
  });

  test('changing the word does not deal the abandoned pair again', () => {
    const [first, second] = BuiltInWords.BY_LANGUAGE.en;
    const used = BuiltInWords.BY_LANGUAGE.en.slice(2).map((entry) => {
      return `en:${entry.id}`;
    });
    useGameStore.setState({ usedWords: used, pendingWord: { language: 'en', entryId: first.id } });

    store().startGame({ language: 'en' });

    expect(store().pendingWord?.entryId).toBe(second.id);
    expect(store().isWordRepeated).toBe(false);
  });

  test('deals a custom pair once every built-in one was played', () => {
    const used = BuiltInWords.BY_LANGUAGE.vi.map((entry) => {
      return `vi:${entry.id}`;
    });
    useGameStore.setState({ usedWords: used });
    store().addCustomWord({ language: 'vi', a: 'Mèo', b: 'Hổ' });

    store().startGame({ language: 'vi' });

    expect([game().civilianWord, game().undercoverWord].sort()).toEqual(['Hổ', 'Mèo']);
    expect(store().isWordRepeated).toBe(false);
  });
});

describe('a running game', () => {
  test('a wrong action throws and changes nothing', () => {
    store().startGame({ language: 'en' });
    const before = game();

    expect(() => {
      store().dispatch({ action: { type: ActionTypes.START_VOTE } });
    }).toThrow();
    expect(store().game).toBe(before);
  });

  test('an action without a game does nothing', () => {
    store().dispatch({ action: { type: ActionTypes.START_VOTE } });

    expect(store().game).toBeNull();
  });

  test('ending it keeps the setup and does not count the word', () => {
    store().setPlayerCount({ playerCount: 4 });
    store().startGame({ language: 'en' });
    store().endGame();

    expect(store().game).toBeNull();
    expect(store().pendingWord).toBeNull();
    expect(store().usedWords).toEqual([]);
    expect(store().playerCount).toBe(4);
  });

  test('finishing the first game creates a group that the next game scores into', () => {
    const names = ['An', 'Binh', 'Chi'];
    store().setPlayerCount({ playerCount: 3 });
    store().startGame({ language: 'en' });
    const firstWord = store().pendingWord?.entryId;
    playToTheEnd(names);

    expect(game().phase).toBe(Phases.FINISHED);
    expect(store().groups).toHaveLength(1);
    const [group] = store().groups;
    expect(store().groupId).toBe(group.id);
    expect([...group.members].sort()).toEqual(names);
    expect(group.usedWords).toEqual([`en:${firstWord}`]);
    expect(store().usedWords).toEqual([]);
    expect(store().pendingWord).toBeNull();

    const total = () => {
      return Object.values(store().groups[0].scores).reduce((sum, score) => {
        return sum + score;
      }, 0);
    };

    const firstTotal = total();
    expect(firstTotal).toBeGreaterThan(0);

    store().startGame({ language: 'en' });
    expect([...store().pickQueue].sort()).toEqual(names);
    playToTheEnd(['an', 'BINH', 'Chi']);

    expect(store().groups).toHaveLength(1);
    expect(store().groups[0].members).toHaveLength(3);
    expect(store().groups[0].usedWords).toHaveLength(2);
    expect(total()).toBeGreaterThan(firstTotal);
  });

  test('a name typed during a group game joins the group at once', () => {
    store().saveGroup({
      group: {
        id: 'g',
        number: 1,
        name: null,
        color: 'CORAL',
        members: ['An'],
        scores: {},
        usedWords: [],
        lastPlayed: null,
      },
    });
    store().selectGroup({ groupId: 'g' });
    store().startGame({ language: 'en' });

    store().dispatch({
      action: { type: ActionTypes.CONFIRM_CARD, playerId: 'p0', name: 'Dung' },
    });

    expect(store().groups[0].members).toEqual(['An', 'Dung']);
  });
});
