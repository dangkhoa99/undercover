import { screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';
import { dialogContent, holdClosingDialogs } from '../helpers/closing';
import { pageHtml, pressOk, revealCard } from '../helpers/play';
import { SEED_WORDS, seedGame, seedGroup } from '../helpers/seed';

beforeEach(resetApp);

const gone = async () => {
  await waitFor(() => {
    expect(dialogContent()).toBeNull();
  });
};

describe('a dialog keeps what it showed while it fades out', () => {
  test('the word of a card, which leaves the page with the fade', async () => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'] });
    const closing = holdClosingDialogs();
    const { user } = openApp({ path: '/play' });
    await revealCard({ user, card: 1, name: 'Ann' });
    const open = dialogContent();

    await pressOk(user);

    expect(dialogContent()).toEqual(open);
    await closing.finish();
    await gone();
    expect(pageHtml()).not.toContain(SEED_WORDS.civilian);
  });

  test('another card never shows the word of the one before, even during the fade', async () => {
    seedGame({ roles: ['civilian', 'undercover', 'civilian'] });
    holdClosingDialogs();
    const { user } = openApp({ path: '/play' });
    await revealCard({ user, card: 1, name: 'Ann' });
    await pressOk(user);

    await user.click(screen.getByRole('button', { name: 'Card 2', hidden: true }));

    expect(dialogContent()?.text).toContain('Enter your name');
    expect(pageHtml()).not.toContain(SEED_WORDS.civilian);
  });

  test('the call of a group member', async () => {
    seedGroup({ name: 'Friends', members: ['Ann', 'Ben', 'Cat'] });
    const closing = holdClosingDialogs();
    const { user } = openApp({ path: '/groups' });
    const target4 = await screen.findByRole('button', { name: 'Choose group' });
    await user.click(target4);
    const target3 = await screen.findByRole('button', { name: 'Start' });
    await user.click(target3);
    await screen.findByRole('dialog');
    const open = dialogContent();

    await pressOk(user);

    expect(dialogContent()).toEqual(open);
    await closing.finish();
    await gone();
  });

  test('a cancelled vote', async () => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'], names: ['Ann'], stage: 'vote' });
    holdClosingDialogs();
    const { user } = openApp({ path: '/play' });
    const target2 = await screen.findByRole('button', { name: 'Vote out Ann' });
    await user.click(target2);
    const open = dialogContent();

    await user.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(dialogContent()).toEqual(open);
  });

  test('a confirmed group deletion', async () => {
    seedGroup({ name: 'Friends', members: ['Ann'] });
    holdClosingDialogs();
    const { user } = openApp({ path: '/groups' });
    const target1 = await screen.findByRole('button', { name: 'Delete group' });
    await user.click(target1);
    const open = dialogContent();

    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete group' }),
    );

    expect(dialogContent()).toEqual(open);
  });

  test('a new member who was added', async () => {
    seedGroup({ name: 'Friends', members: ['Ann'] });
    holdClosingDialogs();
    const { user } = openApp({ path: '/groups' });
    const edit = await screen.findByRole('button', { name: 'Edit group' });
    await user.click(edit);
    const addPlayer = await screen.findByRole('button', { name: 'Add player' });
    await user.click(addPlayer);
    const dialog = screen.getByRole('dialog');
    await user.type(within(dialog).getByRole('textbox'), 'Ben');
    const open = dialogContent();

    await user.click(within(dialog).getByRole('button', { name: 'Add player' }));

    expect(dialogContent()).toEqual(open);
  });
});
