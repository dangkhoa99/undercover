import { screen, within } from '@testing-library/react';
import { type UserEvent } from '@testing-library/user-event';

/** The grid cell of a player. */
export const cellOf = (name: string) => {
  const cell = screen.getByText(name, { selector: 'li span' }).closest('li');

  if (!cell) {
    throw new Error(`[cellOf] no grid cell for ${name} | is the name on the board?`);
  }

  return cell;
};

/** Takes a face-down card and types a name, up to the moment the word is on screen. */
export const revealCard = async (opts: { user: UserEvent; card: number; name: string }) => {
  const button2 = await screen.findByRole('button', { name: `Card ${opts.card}` });
  await opts.user.click(button2);
  const dialog = await screen.findByRole('dialog');
  await opts.user.type(within(dialog).getByRole('textbox'), opts.name);
  await opts.user.click(within(dialog).getByRole('button', { name: 'Get your secret word' }));

  return screen.getByRole('dialog');
};

/** Votes a living player out, up to the confirmation. */
export const voteOut = async (opts: { user: UserEvent; name: string }) => {
  const button = await screen.findByRole('button', { name: `Vote out ${opts.name}` });
  await opts.user.click(button);
  const dialog = await screen.findByRole('dialog', { name: `Eliminate ${opts.name}?` });
  await opts.user.click(within(dialog).getByRole('button', { name: 'Eliminate' }));
};

export const pressOk = async (user: UserEvent) => {
  await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'OK' }));
};

export const pageHtml = () => {
  return document.body.innerHTML;
};
