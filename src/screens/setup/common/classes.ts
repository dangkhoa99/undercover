import { cn } from '@/helpers/class-name';

export class SetupClasses {
  static playerCount(): string {
    return cn('flex flex-col gap-4 pt-4');
  }

  static heading(): string {
    return cn('text-center text-3xl font-extrabold');
  }

  static error(): string {
    return cn('text-center text-sm text-destructive');
  }

  static civilians(): string {
    return cn('w-30 text-center text-lg font-semibold tabular-nums');
  }

  static stepper(): string {
    return cn('flex items-center justify-between gap-3');
  }

  static stepperControls(): string {
    return cn('flex w-30 items-center justify-between');
  }

  static stepperValue(): string {
    return cn('w-6 text-center text-lg font-semibold tabular-nums');
  }
}
