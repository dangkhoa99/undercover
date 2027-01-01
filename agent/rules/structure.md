# Folder structure

| Folder            | Holds                                                                     |
| ----------------- | ------------------------------------------------------------------------- |
| `src/common/`     | Small shared base: `ConstClass`, `TConstValue`, `ApplicationError`        |
| `src/constants/`  | Classes of values used in several places, one file per topic              |
| `src/game/`       | Pure game rules: no React, no DOM, no store                               |
| `src/data/`       | Static data: the word lists, see `words.md`                               |
| `src/stores/`     | Zustand stores `<name>.store.ts` and storage adapters                     |
| `src/hooks/`      | Hooks used by several components, `useXxx.ts`                             |
| `src/helpers/`    | Helpers named for what they do: `class-name.ts` (`cn`)                    |
| `src/i18n/`       | Language setup and locale files                                           |
| `src/components/` | Shared components, see `components.md`                                    |
| `src/screens/`    | One folder per screen, see `components.md`                                |
| `src/__tests__/`  | Every test, see `testing.md`                                              |
| `scripts/`        | Scripts of the repo, run with Bun                                         |

## Rules

- Every folder has an `index.ts` that only re-exports. Exceptions: `helpers/`, `components/` and `screens/` themselves, `components/ui/`, tests.
- Folders and files are kebab-case: `<name>.<role>.ts` (`settings.store.ts`), or a plain plural for shared declarations (`types.ts`, `classes.ts`). Component files are PascalCase, hooks `useXxx.ts`.
- One exported class per file, named like the file. Small classes of values on one topic may share a file with their types.
- A file and a folder in the same place never share a name.
- A constant used by one component stays in its `common/constants.ts`; from the second user on it moves to `src/constants/`.
- Imports go one way: `common` -> `constants` -> `game` -> `data` -> `stores` -> `hooks` -> `components` -> `screens`. `helpers` may use `common`, `constants` and `game`; `i18n` only `constants`. Never upward, and never a folder's own `index.ts` from inside it.
- Routes come from `AppRoutes`, storage keys from `LocalStorageKeys`; never type the literal.
