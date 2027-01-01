import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, reloadApp, resetApp } from '../helpers/app';
import { fixRandom } from '../helpers/random';
import { currentWords } from '../helpers/seed';

beforeEach(resetApp);

const addPair = async (a: string, b: string) => {
  const opened = openApp({ path: '/words' });
  const wordTextbox = await screen.findByRole('textbox', { name: 'Word 1' });
  await opened.user.type(wordTextbox, a);
  await opened.user.type(screen.getByRole('textbox', { name: 'Word 2' }), b);

  return opened;
};

const add = () => {
  return screen.getByRole<HTMLButtonElement>('button', { name: 'Add pair' });
};

describe('custom words', () => {
  test('an added pair is listed, counted on setup and kept after a reload', async () => {
    const { user } = await addPair(' Tea ', 'Coffee');

    await user.click(add());

    expect(screen.getByRole('listitem').textContent).toBe('Tea · Coffee');
    expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Word 1' }).value).toBe('');

    await user.click(screen.getByRole('button', { name: 'Back' }));
    await screen.findByRole('button', { name: /Custom words.*1 pairs/ });

    await reloadApp();
    await screen.findByRole('button', { name: /Custom words.*1 pairs/ });
  });

  test('the same word twice is refused', async () => {
    const { user } = await addPair('Tea', ' tEA ');

    expect(screen.getByRole('alert').textContent).toBe('The two words must be different.');
    expect(add().disabled).toBe(true);
    await user.type(screen.getByRole('textbox', { name: 'Word 2' }), '{Enter}');
    expect(screen.queryByRole('listitem')).toBeNull();
  });

  test('a pair needs both words', async () => {
    await addPair('Tea', '  ');

    expect(add().disabled).toBe(true);
  });

  test('a deleted pair is gone', async () => {
    const { user } = await addPair('Tea', 'Coffee');
    await user.click(add());

    await user.click(screen.getByRole('button', { name: 'Delete pair' }));

    expect(screen.queryByRole('listitem')).toBeNull();
    expect(screen.getByText('No custom pairs yet for this language.')).toBeDefined();
  });

  test('an added pair can be dealt', async () => {
    const { user } = await addPair('Tea', 'Coffee');
    await user.click(add());
    await user.click(screen.getByRole('button', { name: 'Back' }));

    // The highest roll picks the last pair of the list, where custom pairs go.
    fixRandom(0.9999999);
    const startButton = await screen.findByRole('button', { name: 'Start' });
    await user.click(startButton);

    await screen.findByRole('button', { name: 'Card 1' });
    expect(currentWords().sort()).toEqual(['Coffee', 'Tea']);
  });
});
