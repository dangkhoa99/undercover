import { cn } from '@/helpers/class-name';

export class ConfirmDialogClasses {
  static content(): string {
    return cn('gap-4 p-5 text-center wrap-anywhere');
  }

  static footer(): string {
    return cn('mx-0 mb-0 grid grid-cols-2 border-0 bg-transparent p-0');
  }
}
