import React from 'react';

import { AppHeader } from '@/components/app-header';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ElementIds } from '@/constants';
import { ScreenFrameClasses } from '../common/classes';

interface IProps {
  /** Back arrow in the top bar. */
  onBack?: () => void;
  /** Title in the top bar. */
  title?: React.ReactNode;
  /** Top-bar actions, right-aligned. */
  actions?: React.ReactNode;
  /** Extra pinned block under the bar (status panels, name field…). */
  header?: React.ReactNode;
  /** Stays pinned at the bottom: the primary action is never scrolled out of reach. */
  footer?: React.ReactNode;
  /** Scrolls when it does not fit between header and footer. */
  children: React.ReactNode;
}

/** Full-height page: fixed-height top bar, optional pinned header/footer, scrolling middle. */
export const Root: React.FC<IProps> = (props) => {
  return (
    <main id={ElementIds.MAIN_CONTENT} className={ScreenFrameClasses.root()}>
      <div className={ScreenFrameClasses.top()}>
        <AppHeader onBack={props.onBack} title={props.title} actions={props.actions} />

        {props.header}
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <div className={ScreenFrameClasses.body()}>{props.children}</div>
      </ScrollArea>

      {props.footer ? (
        <footer className={ScreenFrameClasses.footer()}>{props.footer}</footer>
      ) : null}
    </main>
  );
};
