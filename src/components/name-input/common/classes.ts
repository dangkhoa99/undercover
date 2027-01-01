import { cn } from '@/helpers/class-name';

export class NameInputClasses {
  static input(): string {
    return cn('h-11 text-center text-base');
  }

  static error(): string {
    return cn('min-h-5 text-sm text-destructive');
  }
}
