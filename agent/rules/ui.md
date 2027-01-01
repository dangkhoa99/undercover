# UI behavior

Accessibility is in `a11y.md`, colors in `css-variables.md` and `contrast.md`.

## Same job, same look

- Use the existing component before writing a new one. No raw `<button>`, `<input>` or `<select>` where `src/components/ui/` has the control.
- A button's look follows its role: `default` for the one main action of a screen, `outline` for the others, `destructive` to confirm something that cannot be undone.

## Flat DOM

An element earns its place with a meaning (`ul`, `button`, a named `section`), a layout of two or more children, a scroll area, an anchor or a ref. Otherwise its classes move to the parent or the child. Space between children is `gap`, not a wrapper with a margin.

## Nothing jumps

- Selecting, loading or counting never moves the neighbours. Show a selection with color or `ring-*`, never with a thicker border, more padding or bolder text.
- Changing numbers use `tabular-nums`. Images and slots that fill later have a fixed size.

## Touch

- Everything that can be tapped is at least 44 x 44 px.
- A second tap while something is running does nothing.

## States of a library part

Look at the element the library renders before styling `disabled`, `checked` or `open`. Many Base UI parts set `data-disabled`, not `disabled`: use `data-[disabled]:`.

## Motion

- `motion` is allowed, for what CSS cannot do: exit animations, drag, a card that turns. Anything simpler is CSS.
- Animate `transform`, `opacity` and colors only. Never `transition-all` **(lint)** and never from `scale(0)`.
- Every animation respects reduced motion: `motion-reduce:` in CSS, `reducedMotion="user"` for `motion`.
- An animation must not reveal a secret, by its length, direction or color.
