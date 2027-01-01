import { describe, expect, test } from 'bun:test';
import { CommitMessage } from '../../../scripts/commit-message';

const scopes = new Set(['game', 'play']);

describe('commit message check', () => {
  test.each([
    'feat(game): reject the team on a tied vote',
    'fix(game,play)!: hide the role after a reload\n\nThe cover was drawn too late.',
    "Merge branch 'develop'",
    'Revert "feat(game): reject the team on a tied vote"',
    'fix(play): hide the role\n# Co-Authored-By: a comment git strips',
  ])('accepts %j', (message) => {
    expect(CommitMessage.findProblems({ message, scopes })).toEqual([]);
  });

  test.each([
    ['', 'is not <type>'],
    ['feat: update code', 'is not <type>'],
    ['added(game): votes', 'is not <type>'],
    ['feat(game, play): add votes', 'is not <type>'],
    ['feat(game,shop): add votes', 'unknown scope shop'],
    ['feat(game): Add votes', 'lower case'],
    ['feat(game): add votes.', 'final period'],
    ['feat(game): add votes\n\nCo-Authored-By: Someone <a@b.c>', 'signature'],
    ['feat(game): add votes\n\n🤖 Generated with a tool', 'signature'],
    ["Merge branch 'develop'\n\nCo-authored-by: Someone <a@b.c>", 'signature'],
  ])('refuses %j', (message, problem) => {
    const problems = CommitMessage.findProblems({ message, scopes });

    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain(problem);
  });

  test('takes the scopes from the first column of the scope table only', () => {
    const rule =
      '| `type` | `feat` |\n\n## Scopes\n\n| `game`, `play` | `src/game/`, `other` |\n\n## Next\n\n| `no` |';

    expect([...CommitMessage.readScopes({ rule })]).toEqual(['game', 'play']);
  });
});
