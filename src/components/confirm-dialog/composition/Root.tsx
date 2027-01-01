import React from 'react';

import { HoldWhileClosed } from '@/components/hold-while-closed';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from '@/components/ui/dialog';
import { useArmInputGuard } from '@/hooks';
import { useTranslation } from 'react-i18next';
import { ConfirmDialogClasses } from '../common/classes';

interface IProps {
  open: boolean;
  /** Cancel button, Escape and outside click. */
  onCancel: () => void;
  onConfirm: () => void;
  title: React.ReactNode;
  /** Warning about what the confirmed action throws away. */
  description?: React.ReactNode;
  confirmLabel: string;
}

/** Cancel / destructive-confirm dialog for actions that lose progress. */
export const Root: React.FC<IProps> = (props) => {
  const { t } = useTranslation();

  useArmInputGuard(props.open);

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      props.onCancel();
    }
  };

  return (
    <Dialog open={props.open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={false} className={ConfirmDialogClasses.content()}>
        <HoldWhileClosed open={props.open}>
          <DialogTitle className="text-lg font-bold">{props.title}</DialogTitle>

          {props.description ? <DialogDescription>{props.description}</DialogDescription> : null}

          <DialogFooter className={ConfirmDialogClasses.footer()}>
            <Button variant="outline" size="lg" className="h-11" onClick={props.onCancel}>
              {t('common.cancel')}
            </Button>

            <Button variant="destructive" size="lg" className="h-11" onClick={props.onConfirm}>
              {props.confirmLabel}
            </Button>
          </DialogFooter>
        </HoldWhileClosed>
      </DialogContent>
    </Dialog>
  );
};
