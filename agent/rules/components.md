# Components

## One folder per component

```
src/components/player-card/
  index.ts                 the only door: export { Root as PlayerCard } from './composition/Root';
  composition/Root.tsx     one PascalCase part per file
  common/classes.ts        PlayerCardClasses
  common/types.ts          only when needed; also hooks.ts, constants.ts, context.ts
```

- Import a component through its folder (`@/components/player-card`), never from `composition/` or `common/` of another component.
- A component of several parts is built in `index.ts`: `Object.assign(Root, { Name, Badge })`.
- Create a file in `common/` only when it has content.
- `src/components/ui/` holds what `shadcn add` generates and is kept as generated. It is the only place with `cva`.

## Screens

A screen is `src/screens/<name>/<Name>.screen.tsx` with an `index.ts`. Its own parts stay in its folder. A part moves to `src/components/` when a second screen needs it, not before.

## Classes

Class strings live in one static class. Each method groups them by concern with `cn()`; the caller's `className` comes last:

```ts
export class PlayerCardClasses {
  static root(opts: { isSelected: boolean; className?: string }): string {
    return cn(
      'flex items-center gap-3',
      'rounded-lg px-3 py-2',
      opts.isSelected && 'ring-2 ring-primary',
      opts.className,
    );
  }
}
```

One or two classes on a single element may stay in the JSX.

## One job

- State goes in a hook, decisions in a class that can be tested without React, markup in `composition/`. Game rules live in `src/game/`.
- A wiring file stays under about 150 lines, a `return` under about 80, any file under 400 **(lint)**.
- Components are `const` arrows typed `React.FC<IProps>`, with a named export.
- Parts that only show things take props and do not read a store.
- Fast-changing state (timer, drag, input) sits in the smallest child. `memo` and `useMemo` only with a measured reason.
- No visible text in the code: see `i18n.md`.
