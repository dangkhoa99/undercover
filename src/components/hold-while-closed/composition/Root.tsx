import React from 'react';

interface IProps {
  open: boolean;
  children: React.ReactNode;
}

const Content: React.FC<IProps> = ({ children }) => {
  return children;
};

// While closed it is not rendered again, so it keeps exactly what it showed.
const HeldContent = React.memo(Content, (_shown, next) => {
  return !next.open;
});

const swallow = (event: React.SyntheticEvent) => {
  event.preventDefault();
  event.stopPropagation();
};

/**
 * Content of a dialog. The state behind it is cleared to close it, yet it fades out for a moment:
 * until it is gone it shows what it showed, and takes no tap or key, since the held handlers still
 * see the old state. `inert` would let a tap fall through and would move the focus.
 */
export const Root: React.FC<IProps> = ({ open, children }) => {
  return (
    // `contents`: the parts stay direct items of the dialog's grid.
    <div
      className="contents"
      onClickCapture={open ? undefined : swallow}
      onKeyDownCapture={open ? undefined : swallow}
    >
      <HeldContent open={open}>{children}</HeldContent>
    </div>
  );
};
