# Code style

Lint (`bun run lint`, preset `@venizia/dev-configs`) enforces the rules marked **(lint)**. Fix the code, never disable a rule.

## Work order

- **Simple first.** The simplest design and the least code that is correct. No option, wrapper or state for a need nobody has yet.
- **Delete first, then write.** In every file you touch, remove what nothing needs: an unused option, a wrapper that only forwards, a state that can be computed, a second copy, a comment that repeats the code.
- Reuse before writing. One job is written one way: same role, same shape.

## Functions

- Arrow functions only, always with a block body and an explicit `return` **(lint)**.

  ```ts
  const names = players.map((player) => {
    return player.name;
  });
  ```

- **One options object**, named `opts`, also for a single parameter: `findPlayer({ playerId })`. Exceptions: a type guard takes its value, and callbacks follow the library that calls them.
- An exported function is a **static method** of a class named for what it is: `WinRules.getWinner({ ... })`. Hooks, components and stores stay plain exports.
- A name opens with its verb: `get`, `build`, `resolve`, `to`. `is` and `has` return a boolean, `assert` throws and returns nothing.
- Early return; at most 3 levels of nesting. Always braces **(lint)**.
- The head of a loop holds a name, never a call **(lint)**.

## Classes

- No `Utility`, `utils` or `util`, neither as a class nor as a file or folder. Name the thing: `Shuffle`, `WinRules`.
- A class of static functions has a singular noun; a list of values has a plural one. A member does not repeat the class name: `Shuffle.run`, not `Shuffle.runShuffle`.

## Values

- A fixed set of strings is a class that extends `ConstClass` from `@/common`, never a union of strings or an enum. Keys and new values are `UPPER_CASE`:

  ```ts
  export class Teams extends ConstClass {
    static readonly CIVILIANS = 'CIVILIANS';
    static readonly INFILTRATORS = 'INFILTRATORS';
  }

  export type TTeam = TConstValue<typeof Teams>;
  ```

  `Teams.values()` lists them, `Teams.isValid(value)` checks a value from outside (storage, a library).
- Every number except `0`, `1` and `-1` **(lint)** and every string with a meaning is a `static readonly` of the class that owns it.
- Lookups use a `Record`, not an `if` or `switch` chain.

## Types

- `interface` starts with `I`, `type` with `T` **(lint)**: `IPlayer`, `TTeam`.
- No cast (`as X`) and no `!` in product code **(lint)**. Fix the type, or check the value. `as const` and `satisfies` are fine.
- Derive a type from its source (`typeof`, `ReturnType`) instead of writing a copy.
- Names are never abbreviated. Acronyms are upper case inside a name (`baseURL`); `Id` stays `Id`.

## Errors and async

- `throw ApplicationError.getError({ message })`, never `new Error` **(lint)**. The message reads `[where] what happened | what to do`.
- A caught error is handled or passed on, never swallowed **(lint)**.
- `await` stands alone on its line **(lint)**. Independent calls run together with `Promise.all`.
- No `async` or `await` inside a hook callback **(lint)**: chain `.then` and `.catch`, and cancel in the cleanup.
- No floating promise and no `void` in front of one **(lint)**.

## Comments

- English. One to three lines, for a lasting fact the code cannot show: a constraint, an outside contract, a gotcha. No history, no issue numbers.

## Imports

`bun run fmt` sorts them: `react`, a blank line, then `@/…`, packages, relative paths. Types use `import { type X }` **(lint)**.
