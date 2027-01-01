import React from 'react';

import { AppHeaderClasses } from '../common/classes';
import { BackButton } from './BackButton';

interface IProps {
  /** Shows the back arrow in the left slot. Omit on screens with nothing to go back to. */
  onBack?: () => void;
  /** Centred page title; truncates instead of wrapping so the bar never changes height. */
  title?: React.ReactNode;
  /** Right slot: badges, shortcuts, add buttons. */
  actions?: React.ReactNode;
}

/**
 * The one top bar of the app. Fixed height and a three-column grid keep the back arrow, title and
 * actions in the same place on every screen, so navigating never shifts the layout.
 */
export const Root: React.FC<IProps> = ({ onBack, title, actions }) => {
  return (
    <header className={AppHeaderClasses.root()}>
      <div className="flex justify-start">{onBack ? <BackButton onClick={onBack} /> : null}</div>

      {title ? <h1 className={AppHeaderClasses.title()}>{title}</h1> : <span />}

      <div className={AppHeaderClasses.actions()}>{actions}</div>
    </header>
  );
};
