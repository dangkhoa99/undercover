import React from 'react';

import { Avatar } from '@/components/avatar';
import { HoldWhileClosed } from '@/components/hold-while-closed';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { type TRole } from '@/constants';
import { useArmInputGuard } from '@/hooks';
import { PlayerDialogClasses } from '../common/classes';

interface IProps {
  open: boolean;
  /** Omit for dialogs that can only be left through their action buttons. */
  onDismiss?: () => void;
  name: string;
  seat: number;
  /** Role of an ousted player; shows the greyed-out avatar. */
  outRole?: TRole;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Fixed-height slot so switching steps never resizes the dialog. */
  body?: React.ReactNode;
  actions: React.ReactNode;
  /** Element focused when the dialog opens (e.g. the name field); defaults to the first control. */
  initialFocus?: React.RefObject<HTMLElement | null>;
}

/** Shared layout of every dialog about a player: avatar, title, description, body, buttons. */
export const Root: React.FC<IProps> = (props) => {
  useArmInputGuard(props.open);

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      props.onDismiss?.();
    }
  };

  return (
    <Dialog open={props.open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        initialFocus={props.initialFocus}
        className={PlayerDialogClasses.content()}
      >
        <HoldWhileClosed open={props.open}>
          <Avatar
            name={props.name || '?'}
            index={props.seat}
            outRole={props.outRole}
            className="mx-auto w-24"
          />

          <div className="flex flex-col gap-1">
            <DialogTitle className={PlayerDialogClasses.title()}>{props.title}</DialogTitle>

            {props.description ? <DialogDescription>{props.description}</DialogDescription> : null}
          </div>

          {props.body ? <div className={PlayerDialogClasses.body()}>{props.body}</div> : null}

          <div className={PlayerDialogClasses.actions()}>{props.actions}</div>
        </HoldWhileClosed>
      </DialogContent>
    </Dialog>
  );
};
