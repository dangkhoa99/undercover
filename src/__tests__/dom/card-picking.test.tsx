import { screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, reloadApp, resetApp } from '../helpers/app';
import { pageHtml, pressOk, revealCard } from '../helpers/play';
import { fixRandom } from '../helpers/random';
import { currentWords, SEED_WORDS, seedGame, seedGroup, type TSeedRole } from '../helpers/seed';

beforeEach(resetApp);

const ROLES: TSeedRole[] = ['civilian', 'undercover', 'mrWhite', 'civilian'];

const noDialog = async () => {
  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });
};

/** Everything on screen but the table-wide infiltrator counts, which name roles on purpose. */
const htmlWithoutCounts = () => {
  const page = document.createElement('div');
  page.innerHTML = pageHtml();
  const heading = [...page.querySelectorAll('p')].find((node) => {
    return node.textContent === 'Remaining infiltrators';
  });
  heading?.parentElement?.remove();

  return page.innerHTML;
};

const expectNoSecret = () => {
  expect(pageHtml()).not.toContain(SEED_WORDS.civilian);
  expect(pageHtml()).not.toContain(SEED_WORDS.undercover);
  expect(htmlWithoutCounts()).not.toMatch(/civilian|undercover word|Undercover|Mr\. White|_MR_/);
};

describe('picking a card', () => {
  test('face-down cards give away no word and no role', async () => {
    seedGame({ roles: ROLES });
    openApp({ path: '/play' });

    await screen.findByRole('button', { name: 'Card 1' });

    expectNoSecret();
  });

  test('the word shows only after the name and is gone after OK', async () => {
    seedGame({ roles: ROLES });
    const { user } = openApp({ path: '/play' });

    const cardButton2 = await screen.findByRole('button', { name: 'Card 2' });
    await user.click(cardButton2);
    expect(pageHtml()).not.toContain(SEED_WORDS.undercover);

    await user.type(screen.getByRole('textbox'), 'Ben');
    expect(pageHtml()).not.toContain(SEED_WORDS.undercover);

    await user.click(screen.getByRole('button', { name: 'Get your secret word' }));
    const dialog = screen.getByRole('dialog', { name: 'Ben' });
    expect(within(dialog).getByText('Your secret word is')).toBeDefined();
    expect(within(dialog).getByText(SEED_WORDS.undercover)).toBeDefined();
    expect(pageHtml()).not.toContain(SEED_WORDS.civilian);

    await pressOk(user);
    await noDialog();

    expect(pageHtml()).not.toContain(SEED_WORDS.undercover);
    expect(screen.getByText('Ben')).toBeDefined();
    expect(screen.queryByRole('button', { name: 'Card 2' })).toBeNull();
    expect(screen.getByRole('heading', { name: 'Player 2' })).toBeDefined();
  });

  test('Mr. White is told who they are instead of a word', async () => {
    seedGame({ roles: ROLES });
    const { user } = openApp({ path: '/play' });

    const dialog = await revealCard({ user, card: 3, name: 'Cat' });

    expect(within(dialog).getByText('You are Mr. White')).toBeDefined();
    expect(within(dialog).getByText('You have no secret word')).toBeDefined();
    expect(pageHtml()).not.toContain(SEED_WORDS.civilian);
    expect(pageHtml()).not.toContain(SEED_WORDS.undercover);
  });

  test('an empty name cannot get a word', async () => {
    seedGame({ roles: ROLES });
    const { user } = openApp({ path: '/play' });
    const cardButton = await screen.findByRole('button', { name: 'Card 1' });
    await user.click(cardButton);
    const submit = screen.getByRole<HTMLButtonElement>('button', { name: 'Get your secret word' });
    expect(submit.disabled).toBe(true);

    await user.type(screen.getByRole('textbox'), '   {Enter}');

    expect(submit.disabled).toBe(true);
    expect(pageHtml()).not.toContain(SEED_WORDS.civilian);
  });

  test('a name already taken is refused, whatever the case and spaces', async () => {
    seedGame({ roles: ROLES });
    const { user } = openApp({ path: '/play' });
    await revealCard({ user, card: 1, name: 'Ann' });
    await pressOk(user);
    await noDialog();

    await user.click(screen.getByRole('button', { name: 'Card 2' }));
    await user.type(screen.getByRole('textbox'), ' ANN {Enter}');

    expect(screen.getByRole('alert').textContent).toBe('Someone already uses this name.');
    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'Get your secret word' }).disabled,
    ).toBe(true);
    expect(pageHtml()).not.toContain(SEED_WORDS.undercover);
  });

  test('spaces around a name are dropped', async () => {
    seedGame({ roles: ROLES });
    const { user } = openApp({ path: '/play' });

    await revealCard({ user, card: 1, name: '  Ann  ' });
    await pressOk(user);
    await noDialog();

    expect(screen.getByText('Ann').textContent).toBe('Ann');
  });

  test('closing the word without OK leaves the card face down', async () => {
    seedGame({ roles: ROLES });
    const { user } = openApp({ path: '/play' });
    await revealCard({ user, card: 1, name: 'Ann' });

    await user.keyboard('{Escape}');
    await noDialog();

    expect(screen.getByRole('button', { name: 'Card 1' })).toBeDefined();
    expect(pageHtml()).not.toContain(SEED_WORDS.civilian);
  });

  test('a reload while a word is on screen comes back to face-down cards', async () => {
    seedGame({ roles: ROLES });
    const { user } = openApp({ path: '/play' });
    await revealCard({ user, card: 2, name: 'Ben' });

    await reloadApp();

    await screen.findByRole('button', { name: 'Card 2' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expectNoSecret();
  });

  test('a reload keeps the cards already taken and shows no word of theirs', async () => {
    seedGame({ roles: ROLES });
    const { user } = openApp({ path: '/play' });
    await revealCard({ user, card: 1, name: 'Ann' });
    await pressOk(user);
    await noDialog();

    await reloadApp();

    await screen.findByText('Ann');
    expect(screen.getByRole('heading', { name: 'Player 2' })).toBeDefined();
    expectNoSecret();
  });

  test('the last card starts the description', async () => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'] });
    const { user } = openApp({ path: '/play' });

    const seats = ['Ann', 'Ben', 'Cat'].entries();

    for (const [index, name] of seats) {
      await revealCard({ user, card: index + 1, name });
      await pressOk(user);
      await noDialog();
    }

    await screen.findByRole('heading', { name: 'Description Time' });
    expect(screen.getByText('Round 1')).toBeDefined();
  });

  test('with a group each member is called by name and types nothing', async () => {
    fixRandom(0);
    seedGroup({ name: 'Friends', members: ['Ann', 'Ben', 'Cat'] });
    const { user } = openApp({ path: '/groups' });
    const chooseGroupButton = await screen.findByRole('button', { name: 'Choose group' });
    await user.click(chooseGroupButton);
    const startButton = await screen.findByRole('button', { name: 'Start' });
    await user.click(startButton);

    const called: string[] = [];

    for (const card of [1, 2, 3]) {
      const call = await screen.findByRole('dialog');
      const name = within(call).getByRole('heading').textContent ?? '';
      called.push(name);
      expect(within(call).getByText('Please pick a card')).toBeDefined();
      await pressOk(user);
      await noDialog();

      await user.click(screen.getByRole('button', { name: `Card ${card}` }));
      const reveal = screen.getByRole('dialog', { name });
      expect(within(reveal).queryByRole('textbox')).toBeNull();
      await pressOk(user);
    }

    expect([...called].sort()).toEqual(['Ann', 'Ben', 'Cat']);
    await screen.findByRole('heading', { name: 'Description Time' });
  });

  test('change word asks first, then deals new words and turns every card down', async () => {
    seedGame({ roles: ROLES });
    const { user } = openApp({ path: '/play' });
    await revealCard({ user, card: 1, name: 'Ann' });
    await pressOk(user);
    await noDialog();

    await user.click(screen.getByRole('button', { name: 'Change word' }));
    const confirm = screen.getByRole('dialog', { name: 'Pick a different word?' });
    await user.click(within(confirm).getByRole('button', { name: 'Cancel' }));
    await noDialog();
    expect(currentWords()).toEqual([SEED_WORDS.civilian, SEED_WORDS.undercover]);
    expect(screen.getByText('Ann')).toBeDefined();

    await user.click(screen.getByRole('button', { name: 'Change word' }));
    await user.click(screen.getByRole('button', { name: 'New word' }));
    await noDialog();

    expect(currentWords()).not.toContain(SEED_WORDS.civilian);
    expect(screen.queryByText('Ann')).toBeNull();
    expect(screen.getAllByRole('button', { name: /^Card \d+$/ })).toHaveLength(ROLES.length);
  });
});
