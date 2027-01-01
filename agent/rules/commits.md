# Commit messages and PR titles

The same format applies to both, in English:

```
<type>(<scope>): <description>
```

| Part            | Rule                                                                                |
| --------------- | ----------------------------------------------------------------------------------- |
| `type`          | `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `build`, `ci`, `chore`  |
| `scope`         | Required, from the list below. Join several with a comma and no space: `(game,play)` |
| `description`   | Imperative (`add`, not `added`), starts in lower case, no final period              |
| Breaking change | `!` before `:`, or `BREAKING CHANGE:` in the body                                   |

The git hook `.githooks/commit-msg` refuses a message that breaks the format, uses an unknown scope or carries a signature. `bun install` turns it on. Never bypass it with `--no-verify`. PR titles are not checked by the hook.

## Scopes

| Scope                                        | Covers                                                                |
| -------------------------------------------- | --------------------------------------------------------------------- |
| `game`                                       | Engine and its constants: `src/game/`, roles, phases                  |
| `home`, `setup`, `play`, `groups`, `words`, `rules`, `settings` | One page with its own components; `words` also covers the word lists |
| `ui`                                         | Components, hooks and styles shared by several pages, theme included  |
| `store`                                      | `src/stores/`, saving and restoring a game                             |
| `i18n`                                       | Language setup, or text changes only                                  |
| `pwa`                                        | Manifest, icons, service worker, offline                              |
| `agent`                                      | `agent/`: plan, rules, test scenarios                                 |
| `deps`                                       | Dependency updates only                                               |
| `repo`                                       | Configs, scripts, test setup, `README.md`                             |

A new page adds its scope to this table in the same commit; the hook reads the list from here.

## Description and body

- Say what changes for the player or the code, not which files were touched.
- One behavior per commit, with its tests. A description that needs "and" twice is two commits.
- Add a body only when the reason is not obvious: why, not how.
- **Never sign as an agent**: no `Co-Authored-By`, no "generated with", no agent or model name, in commits and PR descriptions alike.
- The repo is public: no tokens, personal data or local paths.

```text
# right
feat(game): let a tied vote describe again
fix(play): hide the word when the phone is reloaded
test(game): cover a wrong guess by the last Mr. White

# wrong
feat: update code                      no scope, says nothing
fix(play): Fixed role bug.             past tense, capital, period
feat(game): add votes, groups and UI   several behaviors
```
