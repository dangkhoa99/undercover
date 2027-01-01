import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, jest, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';
import { fakeAudio } from '../helpers/audio';
import { cellOf, pageHtml, pressOk, voteOut } from '../helpers/play';
import { fixRandom } from '../helpers/random';
import { SEED_WORDS, seedDescribeTimer, seedGame, type TSeedRole } from '../helpers/seed';

const audio = fakeAudio();

beforeEach(async () => {
  await resetApp();
  audio.notes = 0;
});

afterEach(() => {
  jest.useRealTimers();
});

const NAMES = ['Ann', 'Ben', 'Cat', 'Dan', 'Eve'];

const ROLES: TSeedRole[] = ['civilian', 'civilian', 'civilian', 'undercover', 'mrWhite'];

const turnOf = (name: string) => {
  return within(cellOf(name)).queryByText(/^Turn \d+$/)?.textContent;
};

const turns = () => {
  return NAMES.map(turnOf);
};

const tick = (seconds: number) => {
  for (let second = 0; second < seconds; second += 1) {
    act(() => {
      jest.advanceTimersByTime(1000);
    });
  }
};

const startAt = (stage: 'describe' | 'vote', roles: TSeedRole[] = ROLES) => {
  seedGame({ roles, names: NAMES, stage });

  return openApp({ path: '/play' });
};

describe('description', () => {
  test('each living player carries their speaking turn', async () => {
    startAt('describe');

    await screen.findByRole('heading', { name: 'Description Time' });

    expect(turns()).toEqual(['Turn 1', 'Turn 2', 'Turn 3', 'Turn 4', 'Turn 5']);
    expect(screen.queryByText('Now describing')).toBeNull();
  });

  test('the timer counts down for one speaker and restarts for the next', () => {
    jest.useFakeTimers();
    seedDescribeTimer({ seconds: 30 });
    startAt('describe');

    const speaking = () => {
      return screen.getByText('Now describing').parentElement?.textContent;
    };

    expect(speaking()).toBe('Now describingAnn');
    expect(screen.getByText('30')).toBeDefined();

    tick(2);
    expect(screen.getByText('28')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(speaking()).toBe('Now describingBen');
    expect(screen.getByText('30')).toBeDefined();

    tick(30);
    expect(screen.getByRole('status').textContent).toBe('Time is up for Ben');
    expect(speaking()).toBe('Now describingBen');
  });

  test('there is no next speaker after the last one', async () => {
    seedDescribeTimer({ seconds: 30 });
    const { user } = startAt('describe');
    const next = await screen.findByRole<HTMLButtonElement>('button', { name: 'Next' });

    for (let speaker = 1; speaker < NAMES.length; speaker += 1) {
      await user.click(next);
    }

    expect(screen.getByText('Now describing').parentElement?.textContent).toBe('Now describingEve');
    expect(next.disabled).toBe(true);
  });

  test('go to vote opens the vote', async () => {
    const { user } = startAt('describe');

    const goToVoteButton = await screen.findByRole('button', { name: 'Go to Vote' });
    await user.click(goToVoteButton);

    await screen.findByRole('heading', { name: 'Elimination Time' });
    expect(screen.getByRole('button', { name: 'Vote out Ann' })).toBeDefined();
  });
});

describe('vote', () => {
  test('cancelling a vote eliminates nobody', async () => {
    const { user } = startAt('vote');
    const voteOutDanButton = await screen.findByRole('button', { name: 'Vote out Dan' });
    await user.click(voteOutDanButton);

    await user.click(
      within(screen.getByRole('dialog', { name: 'Eliminate Dan?' })).getByRole('button', {
        name: 'Cancel',
      }),
    );

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    expect(screen.getByRole('button', { name: 'Vote out Dan' })).toBeDefined();
    expect(screen.getByText('Undercover: 1')).toBeDefined();
  });

  test('describe again keeps the same speaking order', async () => {
    const { user } = startAt('describe', [
      'mrWhite',
      'civilian',
      'civilian',
      'civilian',
      'civilian',
    ]);
    await screen.findByRole('heading', { name: 'Description Time' });
    const before = turns();

    await user.click(screen.getByRole('button', { name: 'Go to Vote' }));
    const describeAgainButton = await screen.findByRole('button', { name: 'Describe again' });
    await user.click(describeAgainButton);

    await screen.findByRole('heading', { name: 'Description Time' });
    expect(turns()).toEqual(before);
    expect(before[0]).toBe('Turn 5');
    expect(screen.getByText('Round 1')).toBeDefined();
  });

  test('an ousted player is announced with their role and the game goes on', async () => {
    fixRandom(0);
    const { user } = startAt('vote');

    await voteOut({ user, name: 'Dan' });

    const dialog = await screen.findByRole('dialog', {
      name: 'An Undercover has been eliminated!',
    });
    expect(within(dialog).getByText('Dan')).toBeDefined();
    expect(within(dialog).getByText('Undercover', { selector: 'p' })).toBeDefined();
    expect(pageHtml()).not.toContain(SEED_WORDS.civilian);

    await pressOk(user);

    await screen.findByRole('heading', { name: 'Description Time' });
    expect(screen.getByText('Round 2')).toBeDefined();
    expect(screen.getByText('Undercover: 0')).toBeDefined();
    expect(within(cellOf('Dan')).getByText('Eliminated: Undercover')).toBeDefined();
    expect(turns()).toEqual(['Turn 1', 'Turn 2', 'Turn 3', undefined, 'Turn 4']);
  });

  test('a civilian who is voted out is announced as a civilian', async () => {
    const { user } = startAt('vote');

    await voteOut({ user, name: 'Ben' });

    await screen.findByRole('dialog', { name: 'A Civilian has been eliminated!' });
  });

  test('Mr. White voted out guesses; a wrong guess eliminates them', async () => {
    const { user } = startAt('vote');

    await voteOut({ user, name: 'Eve' });
    const guess = await screen.findByRole('dialog', { name: 'Mr. White has been found!' });
    expect(within(guess).getByText('Eve, you win if you guess the Civilian word!')).toBeDefined();
    expect(pageHtml()).not.toContain(SEED_WORDS.civilian);

    await user.type(within(guess).getByRole('textbox'), 'Banana');
    await pressOk(user);

    const out = await screen.findByRole('dialog', { name: 'Mr. White has been eliminated!' });
    expect(within(out).getByText('Sorry! You got it wrong (Banana)')).toBeDefined();
    await pressOk(user);
    await screen.findByRole('heading', { name: 'Description Time' });
    expect(screen.getByText('Mr. White: 0')).toBeDefined();
  });

  test('a right guess wins for Mr. White, ignoring case and spaces', async () => {
    const { user } = startAt('vote');
    await voteOut({ user, name: 'Eve' });
    const guess = await screen.findByRole('dialog', { name: 'Mr. White has been found!' });

    await user.type(within(guess).getByRole('textbox'), '  mANGO {Enter}');

    await screen.findByRole('dialog', { name: 'Mr. White wins!' });
  });

  test('voting somebody out makes a sound', async () => {
    const { user } = startAt('vote');

    await voteOut({ user, name: 'Ben' });
    await screen.findByRole('dialog', { name: 'A Civilian has been eliminated!' });

    expect(audio.notes).toBeGreaterThan(0);
  });
});

describe('leaving a game', () => {
  test('asks first; cancel stays in the game', async () => {
    const { user } = startAt('vote');
    const backButton = await screen.findByRole('button', { name: 'Back' });
    await user.click(backButton);
    const dialog = screen.getByRole('dialog', { name: 'End this game?' });

    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    expect(screen.getByRole('heading', { name: 'Elimination Time' })).toBeDefined();
  });

  test('confirming drops the game and goes to setup', async () => {
    const { user } = startAt('vote');
    const backButton = await screen.findByRole('button', { name: 'Back' });
    await user.click(backButton);

    await user.click(screen.getByRole('button', { name: 'End game' }));

    await screen.findByRole('heading', { name: 'Players: 5' });
    expect(window.location.pathname).toBe('/setup');

    await user.click(screen.getByRole('button', { name: 'Back' }));
    await screen.findByRole('link', { name: 'New game' });
    expect(screen.queryByRole('link', { name: 'Continue game' })).toBeNull();
  });
});
