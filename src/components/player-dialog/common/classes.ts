import { cn } from '@/helpers/class-name';

export class PlayerDialogClasses {
  static content(): string {
    // A name or word without spaces wraps instead of widening the dialog.
    return cn('items-center gap-3 p-5 text-center wrap-anywhere');
  }

  static title(): string {
    return cn(
      'flex min-h-12 items-center justify-center',
      'text-lg leading-snug font-bold text-balance',
    );
  }

  static body(): string {
    return cn('flex w-full flex-col justify-center gap-1', 'min-h-20');
  }

  static actions(): string {
    return cn('grid w-full auto-cols-fr grid-flow-col gap-2');
  }
}
