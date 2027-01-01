import { cleanup, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';
import { pressOk, voteOut } from '../helpers/play';
import { seedGame, seedGroup } from '../helpers/seed';

beforeEach(resetApp);

const MEMBERS = ['Ann', 'Ben', 'Cat', 'Dan'];

const openEditor = async (members = MEMBERS) => {
  seedGroup({ name: 'Friends', members });
  const opened = openApp({ path: '/groups' });
  const editGroupButton = await screen.findByRole('button', { name: 'Edit group' });
  await opened.user.click(editGroupButton);
  await screen.findByRole('textbox', { name: 'Group name' });

  return opened;
};

const save = () => {
  return screen.getByRole<HTMLButtonElement>('button', { name: 'Save changes' });
};

const noDialog = async () => {
  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });
};

describe('groups', () => {
  test('there is none before the first game', async () => {
    openApp({ path: '/groups' });

    await screen.findByText('No groups yet. Finish a game or tap + to create one.');
  });

  test('the first finished game creates one with its players', async () => {
    seedGame({
      roles: ['civilian', 'civilian', 'undercover'],
      names: ['Ann', 'Ben', 'Cat'],
      stage: 'vote',
    });
    const { user } = openApp({ path: '/play' });
    await voteOut({ user, name: 'Cat' });
    await pressOk(user);
    const button = await screen.findByRole('button', { name: /Tap to continue/ });
    await user.click(button);
    await user.click(screen.getByRole('button', { name: 'Home' }));
    cleanup();
    openApp({ path: '/groups' });

    const newGroupHeading = await screen.findByRole('heading', { name: 'New Group 1' });
    const card = newGroupHeading.closest('article');

    expect(card?.textContent).toContain('Last played:');
    expect(card?.textContent).toContain('Words: 1 used');

    for (const name of ['Ann', 'Ben', 'Cat']) {
      expect(card?.textContent).toContain(name);
    }
  });

  test('choosing a group sizes the table to it and it can be dropped again', async () => {
    seedGroup({ name: 'Friends', members: MEMBERS });
    const { user } = openApp({ path: '/groups' });

    const chooseGroupButton = await screen.findByRole('button', { name: 'Choose group' });
    await user.click(chooseGroupButton);

    await screen.findByRole('heading', { name: 'Players: 4' });
    expect(screen.getByRole('heading', { name: 'Friends' })).toBeDefined();
    expect(screen.getByText('4 players')).toBeDefined();

    await user.click(screen.getByRole('button', { name: 'Play without a group' }));

    expect(screen.queryByRole('heading', { name: 'Friends' })).toBeNull();
  });

  test('deleting asks first', async () => {
    seedGroup({ name: 'Friends', members: MEMBERS });
    const { user } = openApp({ path: '/groups' });
    const deleteGroupButton = await screen.findByRole('button', { name: 'Delete group' });
    await user.click(deleteGroupButton);

    await user.click(
      within(screen.getByRole('dialog', { name: 'Delete "Friends"?' })).getByRole('button', {
        name: 'Cancel',
      }),
    );
    await noDialog();
    expect(screen.getByRole('heading', { name: 'Friends' })).toBeDefined();

    await user.click(screen.getByRole('button', { name: 'Delete group' }));
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete group' }),
    );
    await noDialog();

    expect(screen.queryByRole('heading', { name: 'Friends' })).toBeNull();
  });

  test('a new group starts empty and is kept once saved', async () => {
    const { user } = openApp({ path: '/groups' });
    const newGroupButton = await screen.findByRole('button', { name: 'New group' });
    await user.click(newGroupButton);
    const name = await screen.findByRole<HTMLInputElement>('textbox', { name: 'Group name' });
    expect(name.value).toBe('New Group 1');
    expect(save().disabled).toBe(true);

    await user.clear(name);
    await user.type(name, 'Office');
    await user.click(save());

    await screen.findByRole('heading', { name: 'Office' });
    expect(window.location.pathname).toBe('/groups');
  });

  test('a renamed group keeps its new name', async () => {
    const { user } = await openEditor();

    await user.type(screen.getByRole('textbox', { name: 'Group name' }), ' 2');
    await user.click(save());

    await screen.findByRole('heading', { name: 'Friends 2' });
  });

  test('members are added and removed, and kept once saved', async () => {
    const { user } = await openEditor();

    await user.click(screen.getByRole('button', { name: 'Remove Ben' }));
    await user.click(screen.getByRole('button', { name: 'Add player' }));
    const dialog = screen.getByRole('dialog', { name: 'New player' });
    await user.type(within(dialog).getByRole('textbox'), 'Eve');
    await user.click(within(dialog).getByRole('button', { name: 'Add player' }));
    await noDialog();
    await user.click(save());

    const friendsHeading = await screen.findByRole('heading', { name: 'Friends' });
    const card = friendsHeading.closest('article');
    expect(card?.textContent).toContain('Eve');
    expect(card?.textContent).not.toContain('Ben');
  });

  test('the same member cannot be added twice', async () => {
    const { user } = await openEditor();
    await user.click(screen.getByRole('button', { name: 'Add player' }));
    const dialog = screen.getByRole('dialog', { name: 'New player' });
    const add = within(dialog).getByRole<HTMLButtonElement>('button', { name: 'Add player' });
    expect(add.disabled).toBe(true);

    await user.type(within(dialog).getByRole('textbox'), ' ann{Enter}');

    expect(within(dialog).getByRole('alert').textContent).toBe('Someone already uses this name.');
    expect(add.disabled).toBe(true);
  });

  test('leaving with unsaved changes asks; discard throws them away', async () => {
    const { user } = await openEditor();
    await user.type(screen.getByRole('textbox', { name: 'Group name' }), ' 2');

    await user.click(screen.getByRole('button', { name: 'Back' }));
    const dialog = screen.getByRole('dialog', { name: 'Leave without saving?' });
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    await noDialog();
    expect(screen.getByRole('textbox', { name: 'Group name' })).toBeDefined();

    await user.click(screen.getByRole('button', { name: 'Back' }));
    await user.click(screen.getByRole('button', { name: 'Discard' }));

    await screen.findByRole('heading', { name: 'Friends' });
    expect(window.location.pathname).toBe('/groups');
  });

  test('leaving without changes does not ask', async () => {
    const { user } = await openEditor();
    expect(save().disabled).toBe(true);

    await user.click(screen.getByRole('button', { name: 'Back' }));

    await screen.findByRole('heading', { name: 'Friends' });
  });

  test('an unknown group id goes back to the list', async () => {
    openApp({ path: '/groups/nothing' });

    await screen.findByRole('heading', { name: 'Groups' });
    expect(window.location.pathname).toBe('/groups');
  });
});
